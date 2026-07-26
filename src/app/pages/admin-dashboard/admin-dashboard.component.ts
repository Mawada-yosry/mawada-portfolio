import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DEFAULT_PORTFOLIO_CONTENT } from '../../core/data/default-content';
import { PortfolioContent } from '../../core/models/portfolio.model';
import { AuthService } from '../../core/services/auth.service';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnInit, OnDestroy {
  content: PortfolioContent = structuredClone(DEFAULT_PORTFOLIO_CONTENT);
  activeTab = 'general';
  loading = true;
  saving = false;
  backendConnected = true;
  message = '';
  private messageTimer?: ReturnType<typeof setTimeout>;

  tabs = [
    { id: 'general', label: 'General & Theme' },
    { id: 'hero', label: 'Cover' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'work', label: 'Training & Work' },
    { id: 'projects', label: 'Projects' },
    { id: 'cta', label: 'Contact & Links' }
  ];

  constructor(
    private portfolioService: PortfolioService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadContent();
  }

  ngOnDestroy(): void {
    if (this.messageTimer) {
      clearTimeout(this.messageTimer);
    }
  }

  loadContent(): void {
    this.loading = true;
    this.portfolioService.getContentFromApi().subscribe({
      next: (content) => {
        this.content = structuredClone(content);
        this.backendConnected = true;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.content = structuredClone(DEFAULT_PORTFOLIO_CONTENT);
        this.backendConnected = false;
        this.loading = false;
        this.message = 'Backend is not connected. Start backend before saving.';
        this.cdr.markForCheck();
      }
    });
  }

  save(): void {
    this.saving = true;
    this.message = '';
    this.portfolioService.updateContent(this.content).subscribe({
      next: (content) => {
        this.content = structuredClone(content);
        this.backendConnected = true;
        this.saving = false;
        this.message = 'Changes saved successfully.';
        localStorage.setItem('mawada-portfolio-updated', Date.now().toString());
        this.cdr.markForCheck();
        if (this.messageTimer) {
          clearTimeout(this.messageTimer);
        }
        this.messageTimer = setTimeout(() => {
          this.message = '';
          this.cdr.markForCheck();
        }, 3500);
      },
      error: () => {
        this.backendConnected = false;
        this.saving = false;
        this.message = 'Could not save. Check that backend and MongoDB are running, then log in again.';
        this.cdr.markForCheck();
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }

  onProfileImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      this.message = 'Please choose an image file.';
      input.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => this.compressProfileImage(String(reader.result));
    reader.onerror = () => {
      this.message = 'Could not read the selected image.';
      this.cdr.markForCheck();
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  addRole(): void {
    this.content.hero.roles.push('New Role');
  }

  addAboutParagraph(): void {
    this.content.about.paragraphs.push('New paragraph');
  }

  addAboutCard(): void {
    this.content.about.cards.push({ icon: '✦', title: 'New Card', description: 'Card description', technologies: 'Technology' });
  }

  addEducation(): void {
    this.content.education.items.push({ period: 'Year', degree: 'Degree', place: 'Place', description: 'Description' });
  }

  addSkillGroup(): void {
    this.content.skills.groups.push({ number: `0${this.content.skills.groups.length + 1}`, title: 'New Group', skills: ['New Skill'] });
  }

  addSkill(groupIndex: number): void {
    this.content.skills.groups[groupIndex].skills.push('New Skill');
  }

  addWork(): void {
    this.content.work.items.push({ period: 'Year', role: 'Role', company: 'Company', description: 'Description', tags: ['Tag'] });
  }

  addWorkTag(index: number): void {
    this.content.work.items[index].tags.push('New Tag');
  }

  addProject(): void {
    this.content.projects.items.push({
      number: `0${this.content.projects.items.length + 1}`,
      title: 'New Project',
      type: 'Project Type',
      description: 'Project description',
      features: ['Feature'],
      technologies: ['Technology'],
      preview: 'portfolio',
      featured: false,
      liveUrl: '',
      codeUrl: ''
    });
  }

  addProjectFeature(index: number): void {
    this.content.projects.items[index].features.push('New Feature');
  }

  addProjectTechnology(index: number): void {
    this.content.projects.items[index].technologies.push('New Technology');
  }

  remove<T>(items: T[], index: number): void {
    items.splice(index, 1);
  }

  private compressProfileImage(source: string): void {
    const image = new Image();
    image.onload = () => {
      const maxWidth = 1200;
      const maxHeight = 1500;
      const scale = Math.min(1, maxWidth / image.width, maxHeight / image.height);
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext('2d');

      if (!context) {
        this.message = 'Could not process the selected image.';
        this.cdr.markForCheck();
        return;
      }

      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      this.content.hero.imageUrl = canvas.toDataURL('image/jpeg', 0.84);
      this.content.hero.imageAlt = this.content.hero.imageAlt || `Portrait of ${this.content.brand.fullName}`;
      this.message = 'Photo prepared. Press Save Changes to publish it.';
      this.cdr.markForCheck();
    };
    image.onerror = () => {
      this.message = 'Could not process the selected image.';
      this.cdr.markForCheck();
    };
    image.src = source;
  }
}
