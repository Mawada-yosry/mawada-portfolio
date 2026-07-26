import { CommonModule } from '@angular/common';
import { AfterViewInit, ChangeDetectorRef, Component, NgZone, OnDestroy, OnInit } from '@angular/core';
import { DEFAULT_PORTFOLIO_CONTENT } from '../../core/data/default-content';
import { PortfolioContent } from '../../core/models/portfolio.model';
import { PortfolioService } from '../../core/services/portfolio.service';

type Theme = 'dark' | 'light';
type PortfolioProject = PortfolioContent['projects']['items'][number];

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss'
})
export class PortfolioComponent implements OnInit, AfterViewInit, OnDestroy {
  content: PortfolioContent = structuredClone(DEFAULT_PORTFOLIO_CONTENT);
  theme: Theme = 'dark';
  menuOpen = false;
  activeSection = 'home';
  typedRole = '';
  currentYear = new Date().getFullYear();

  private roleIndex = 0;
  private characterIndex = 0;
  private deleting = false;
  private typingTimer?: ReturnType<typeof setTimeout>;
  private observer?: IntersectionObserver;
  private sectionObserver?: IntersectionObserver;
  private viewReady = false;
  private scrollFrame?: number;
  private mouseFrame?: number;
  private observerFrame?: number;
  private secondObserverFrame?: number;
  private mouseX = 0;
  private mouseY = 0;

  constructor(
    private portfolioService: PortfolioService,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  get education() {
    return this.content.education.items;
  }

  get skillGroups() {
    return this.content.skills.groups;
  }

  get experience() {
    return this.content.work.items;
  }

  get projects() {
    return this.content.projects.items;
  }

  ngOnInit(): void {
    window.addEventListener('storage', this.handleContentUpdate);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    this.loadContent();
  }

  ngAfterViewInit(): void {
    this.viewReady = true;
    this.scheduleObserverRefresh();
    this.setupOptimizedPointerAndScroll();
  }

  ngOnDestroy(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }
    if (this.scrollFrame) {
      cancelAnimationFrame(this.scrollFrame);
    }
    if (this.mouseFrame) {
      cancelAnimationFrame(this.mouseFrame);
    }
    if (this.observerFrame) {
      cancelAnimationFrame(this.observerFrame);
    }
    if (this.secondObserverFrame) {
      cancelAnimationFrame(this.secondObserverFrame);
    }
    this.observer?.disconnect();
    this.sectionObserver?.disconnect();
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('storage', this.handleContentUpdate);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
  }

  toggleTheme(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('mawada-theme', this.theme);
    this.applyTheme();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  scrollTo(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    this.closeMenu();
  }

  trackByTitle(index: number, item: { title?: string; role?: string; degree?: string }): string {
    return `${index}-${item.title ?? item.role ?? item.degree ?? 'item'}`;
  }

  trackByValue(index: number, value: string): string {
    return `${index}-${value}`;
  }

  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    if (!image.dataset['fallbackApplied']) {
      image.dataset['fallbackApplied'] = 'true';
      image.src = 'profile-placeholder.svg';
    }
  }

  normalizeExternalUrl(url: string): string {
    const value = url?.trim();
    if (!value) {
      return '';
    }

    if (/^(https?:\/\/|mailto:|tel:)/i.test(value)) {
      return value;
    }

    return `https://${value}`;
  }

  hasProjectLink(project: PortfolioProject): boolean {
    return Boolean(project.liveUrl?.trim() || project.codeUrl?.trim());
  }

  openProject(project: PortfolioProject, event?: Event): void {
    event?.preventDefault();
    event?.stopPropagation();

    const projectUrl = project.liveUrl?.trim() || project.codeUrl?.trim();
    if (!projectUrl) {
      return;
    }

    window.open(this.normalizeExternalUrl(projectUrl), '_blank', 'noopener,noreferrer');
  }

  get emailLink(): string {
    const email = this.content.brand.email?.trim();
    const subject = encodeURIComponent('Portfolio inquiry — Mawada Yosry');
    return email ? `mailto:${email}?subject=${subject}` : '#contact';
  }

  private loadContent(): void {
    this.portfolioService.getContent().subscribe((content) => {
      this.content = content;
      this.applyCustomColors();
      const savedTheme = localStorage.getItem('mawada-theme') as Theme | null;
      this.theme = savedTheme ?? this.content.theme.defaultMode;
      this.applyTheme();
      this.restartTyping();
      this.cdr.markForCheck();
      this.scheduleObserverRefresh();
    });
  }

  private readonly handleContentUpdate = (event: StorageEvent): void => {
    if (event.key === 'mawada-portfolio-updated') {
      this.loadContent();
    }
  };

  private readonly handleVisibilityChange = (): void => {
    if (document.visibilityState === 'visible') {
      this.loadContent();
    }
  };

  private readonly handleScroll = (): void => {
    if (this.scrollFrame) {
      return;
    }

    this.scrollFrame = requestAnimationFrame(() => {
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = documentHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / documentHeight) * 100)) : 0;
      document.querySelector<HTMLElement>('.scroll-progress')?.style.setProperty('width', `${progress}%`);
      this.scrollFrame = undefined;
    });
  };

  private readonly handleMouseMove = (event: MouseEvent): void => {
    this.mouseX = event.clientX;
    this.mouseY = event.clientY;

    if (this.mouseFrame) {
      return;
    }

    this.mouseFrame = requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--mouse-x', `${this.mouseX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${this.mouseY}px`);
      this.mouseFrame = undefined;
    });
  };

  private setupOptimizedPointerAndScroll(): void {
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.handleScroll, { passive: true });
      this.handleScroll();

      const supportsPointerEffects = window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (supportsPointerEffects) {
        window.addEventListener('mousemove', this.handleMouseMove, { passive: true });
      } else {
        document.documentElement.classList.add('disable-pointer-glow');
      }
    });
  }

  private applyTheme(): void {
    document.documentElement.setAttribute('data-theme', this.theme);
  }

  private applyCustomColors(): void {
    document.documentElement.style.setProperty('--portfolio-primary', this.content.theme.primary);
    document.documentElement.style.setProperty('--portfolio-primary-dark', this.content.theme.primaryDark);
    document.documentElement.style.setProperty('--portfolio-accent', this.content.theme.accent || '#ff4fa3');
  }

  private restartTyping(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }
    this.roleIndex = 0;
    this.characterIndex = 0;
    this.deleting = false;
    this.typedRole = '';
    this.cdr.markForCheck();
    this.startTyping();
  }

  private startTyping(): void {
    const roles = this.content.hero.roles.length ? this.content.hero.roles : ['Junior MEAN Stack Developer'];
    const currentRole = roles[this.roleIndex % roles.length];

    this.typedRole = this.deleting ? currentRole.slice(0, this.characterIndex--) : currentRole.slice(0, this.characterIndex++);
    this.cdr.markForCheck();

    let delay = this.deleting ? 42 : 68;

    if (!this.deleting && this.characterIndex > currentRole.length) {
      this.deleting = true;
      delay = 1350;
    }

    if (this.deleting && this.characterIndex < 0) {
      this.deleting = false;
      this.roleIndex = (this.roleIndex + 1) % roles.length;
      this.characterIndex = 0;
      delay = 260;
    }

    this.typingTimer = setTimeout(() => this.startTyping(), delay);
  }

  private scheduleObserverRefresh(): void {
    if (!this.viewReady) {
      return;
    }

    if (this.observerFrame) {
      cancelAnimationFrame(this.observerFrame);
    }
    if (this.secondObserverFrame) {
      cancelAnimationFrame(this.secondObserverFrame);
    }

    this.cdr.markForCheck();
    this.observerFrame = requestAnimationFrame(() => {
      this.secondObserverFrame = requestAnimationFrame(() => {
        this.setupRevealObserver();
        this.setupSectionObserver();
        this.secondObserverFrame = undefined;
      });
      this.observerFrame = undefined;
    });
  }

  private setupRevealObserver(): void {
    this.observer?.disconnect();
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('revealed'));
      return;
    }

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          this.observer?.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -3% 0px' });

    elements.forEach((element) => {
      if (!element.classList.contains('revealed')) {
        this.observer?.observe(element);
      }
    });
  }

  private setupSectionObserver(): void {
    this.sectionObserver?.disconnect();
    const sections = document.querySelectorAll<HTMLElement>('main section[id]');

    if (!('IntersectionObserver' in window)) {
      return;
    }

    this.sectionObserver = new IntersectionObserver((entries) => {
      const visibleEntry = entries.find((entry) => entry.isIntersecting);
      if (visibleEntry && visibleEntry.target.id !== this.activeSection) {
        this.ngZone.run(() => {
          this.activeSection = visibleEntry.target.id;
          this.cdr.markForCheck();
        });
      }
    }, { rootMargin: '-32% 0px -58% 0px', threshold: 0 });

    sections.forEach((section) => this.sectionObserver?.observe(section));
  }
}
