import { Injectable, signal, computed } from '@angular/core';
import { environment } from '../../../environments/environment';
import { AppSetting, HeroItem, TodaysSpecial, FeaturedItem, Category, MenuItem, GalleryItem, ExperienceItem, Review, BrandSettings } from '../models/index';

interface SheetTabConfig {
  name: string;
  gid: number;
}

@Injectable({ providedIn: 'root' })
export class GoogleSheetService {
  private readonly sheetId = environment.googleSheetId;
  private readonly useSheets = environment.useGoogleSheets;

  private readonly tabs: Record<string, string> = {
    hero_items: 'Hero',
    todays_specials: 'Specials',
    featured_items: 'Featured',
    categories: 'Categories',
    menu_items: 'Menu',
    gallery: 'Gallery',
    experience: 'Experience',
    reviews: 'Reviews',
    brand_settings: 'Brand',
  };

  private buildCsvUrl(sheetName: string): string {
    return `https://docs.google.com/spreadsheets/d/${this.sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
  }

  async fetchTab<T>(tabName: string, parser: (rows: Record<string, string>[]) => T[]): Promise<T[] | null> {
    if (!this.useSheets || !this.sheetId) {
      return null;
    }

    const sheetName = this.tabs[tabName];
    if (!sheetName) return null;

    try {
      const response = await fetch(this.buildCsvUrl(sheetName));
      if (!response.ok) return null;

      const csvText = await response.text();
      const rows = this.parseCsv(csvText);
      return parser(rows);
    } catch {
      console.warn(`Failed to fetch Google Sheet tab: ${tabName}`);
      return null;
    }
  }

  async fetchKeyValueTab(tabName: string): Promise<Record<string, string> | null> {
    if (!this.useSheets || !this.sheetId) return null;

    const sheetName = this.tabs[tabName];
    if (!sheetName) return null;

    try {
      const response = await fetch(this.buildCsvUrl(sheetName));
      if (!response.ok) return null;

      const csvText = await response.text();
      const rows = this.parseCsv(csvText);
      const result: Record<string, string> = {};
      rows.forEach(row => {
        if (row['key'] && row['value'] !== undefined) {
          result[row['key']] = row['value'];
        }
      });
      return result;
    } catch {
      console.warn(`Failed to fetch Google Sheet tab: ${tabName}`);
      return null;
    }
  }

  private parseCsv(csvText: string): Record<string, string>[] {
    const lines = csvText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length < 2) return [];

    const headers = this.parseCsvLine(lines[0]);
    const rows: Record<string, string>[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = this.parseCsvLine(lines[i]);
      const row: Record<string, string> = {};
      headers.forEach((header, index) => {
        row[header] = values[index] || '';
      });
      rows.push(row);
    }

    return rows;
  }

  private parseCsvLine(line: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    result.push(current.trim());
    return result;
  }
}
