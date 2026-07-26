import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { API_URL } from '../api.config';
import { DEFAULT_PORTFOLIO_CONTENT } from '../data/default-content';
import { PortfolioContent } from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  constructor(private http: HttpClient) {}

  getContent(): Observable<PortfolioContent> {
    return this.getContentFromApi().pipe(
      catchError(() => of(structuredClone(DEFAULT_PORTFOLIO_CONTENT)))
    );
  }

  getContentFromApi(): Observable<PortfolioContent> {
    return this.http.get<PortfolioContent>(`${API_URL}/portfolio`).pipe(
      map((content) => this.mergeWithDefaults(content))
    );
  }

  updateContent(content: PortfolioContent): Observable<PortfolioContent> {
    return this.http.put<PortfolioContent>(`${API_URL}/portfolio`, content).pipe(
      map((updatedContent) => this.mergeWithDefaults(updatedContent))
    );
  }

  private mergeWithDefaults(content: Partial<PortfolioContent> | null | undefined): PortfolioContent {
    const defaults = structuredClone(DEFAULT_PORTFOLIO_CONTENT);
    const source = content ?? {};

    return {
      ...defaults,
      ...source,
      theme: { ...defaults.theme, ...source.theme },
      brand: { ...defaults.brand, ...source.brand },
      hero: { ...defaults.hero, ...source.hero },
      about: { ...defaults.about, ...source.about },
      education: { ...defaults.education, ...source.education },
      skills: { ...defaults.skills, ...source.skills },
      work: { ...defaults.work, ...source.work },
      projects: { ...defaults.projects, ...source.projects },
      cta: { ...defaults.cta, ...source.cta },
      socials: { ...defaults.socials, ...source.socials }
    };
  }
}
