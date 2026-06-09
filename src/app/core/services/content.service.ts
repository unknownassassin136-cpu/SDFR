import { Injectable, signal, computed } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  AppSetting, HeroItem, TodaysSpecial, FeaturedItem,
  Category, MenuItem, GalleryItem, ExperienceItem, Review, BrandSettings
} from '../models/index';
import {
  MOCK_SETTINGS, MOCK_HERO_ITEMS, MOCK_TODAYS_SPECIALS,
  MOCK_FEATURED_ITEMS, MOCK_CATEGORIES, MOCK_MENU_ITEMS,
  MOCK_GALLERY, MOCK_EXPERIENCE_ITEMS, MOCK_REVIEWS,
  MOCK_BRAND_SETTINGS
} from '../data/mock-data';
import { GoogleSheetService } from './google-sheet.service';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly _settings = signal<AppSetting[]>(environment.useMockData ? MOCK_SETTINGS : []);
  private readonly _brandSettings = signal<BrandSettings>(environment.useMockData ? MOCK_BRAND_SETTINGS : {
    restaurant_name: '', tagline: '', logo_url: '', phone: '', whatsapp: '',
    email: '', address: '', instagram: '', facebook: '', youtube: '',
    google_maps_url: '', opening_hours: ''
  });
  private readonly _heroItems = signal<HeroItem[]>(environment.useMockData ? MOCK_HERO_ITEMS : []);
  private readonly _todaysSpecials = signal<TodaysSpecial[]>(environment.useMockData ? MOCK_TODAYS_SPECIALS : []);
  private readonly _featuredItems = signal<FeaturedItem[]>(environment.useMockData ? MOCK_FEATURED_ITEMS : []);
  private readonly _categories = signal<Category[]>(environment.useMockData ? MOCK_CATEGORIES : []);
  private readonly _menuItems = signal<MenuItem[]>(environment.useMockData ? MOCK_MENU_ITEMS : []);
  private readonly _galleryItems = signal<GalleryItem[]>(environment.useMockData ? MOCK_GALLERY : []);
  private readonly _experienceItems = signal<ExperienceItem[]>(environment.useMockData ? MOCK_EXPERIENCE_ITEMS : []);
  private readonly _reviews = signal<Review[]>(environment.useMockData ? MOCK_REVIEWS : []);
  private readonly _loaded = signal<boolean>(false);

  // --- Public Readonly Signals ---
  readonly settings = this._settings.asReadonly();
  readonly brandSettings = this._brandSettings.asReadonly();
  readonly heroItems = computed(() => this._heroItems().filter(i => i.active).sort((a, b) => a.display_order - b.display_order));
  readonly todaysSpecials = computed(() => this._todaysSpecials().filter(i => i.active));
  readonly featuredItems = computed(() => this._featuredItems().filter(i => i.active));
  readonly categories = computed(() => this._categories().filter(c => c.active));
  readonly menuItems = computed(() => this._menuItems().filter(i => i.active));
  readonly galleryItems = computed(() => this._galleryItems().filter(i => i.active));
  readonly experienceItems = computed(() => this._experienceItems().filter(i => i.active).sort((a, b) => a.display_order - b.display_order));
  readonly reviews = computed(() => this._reviews().filter(r => r.active));
  readonly loaded = this._loaded.asReadonly();

  // --- Settings-derived Computed Signals ---
  readonly showPrices = computed(() => this.getSettingValue('show_prices') !== 'false');
  readonly showServing = computed(() => this.getSettingValue('show_serving') !== 'false');
  readonly showQuantity = computed(() => this.getSettingValue('show_quantity') !== 'false');
  readonly showReviews = computed(() => this.getSettingValue('show_reviews') !== 'false');

  constructor(private sheetService: GoogleSheetService) {
    this.loadData();
  }

  private getSettingValue(key: string): string {
    const setting = this._settings().find(s => s.key === key);
    return setting?.value || 'true';
  }

  private async loadData(): Promise<void> {
    try {
      // Attempt Google Sheets fetch — falls back to mock data on failure
      const settingsKV = await this.sheetService.fetchKeyValueTab('settings');
      if (settingsKV) {
        const settings: AppSetting[] = Object.entries(settingsKV).map(([key, value]) => ({ key, value }));
        this._settings.set(settings);
      }

      const brandRows = await this.sheetService.fetchTab<any>('brand_settings', rows => rows);
      if (brandRows && brandRows.length > 0) {
        const brandKV = brandRows[0];
        this._brandSettings.set({
          restaurant_name: brandKV['restaurant_name'] || '',
          tagline: brandKV['tagline'] || '',
          logo_url: brandKV['logo_url'] || '',
          phone: brandKV['phone'] || '',
          whatsapp: brandKV['whatsapp'] || '',
          email: brandKV['email'] || '',
          address: brandKV['address'] || '',
          instagram: brandKV['instagram'] || '',
          facebook: brandKV['facebook'] || '',
          youtube: brandKV['youtube'] || '',
          google_maps_url: brandKV['google_maps_url'] || '',
          opening_hours: brandKV['opening_hours'] || '',
        });
      }

      // Fetch Lists
      const heroItems = await this.sheetService.fetchTab<HeroItem>('hero_items', rows => 
        rows.map((r, i) => ({ id: r['id'], title: r['title'], subtitle: r['subtitle'], active: true, display_order: i, media: { media_url: r['media_url'], media_type: (r['media_type'] || 'image') as any } }))
      );
      if (heroItems && heroItems.length > 0) this._heroItems.set(heroItems);

      const todaysSpecials = await this.sheetService.fetchTab<TodaysSpecial>('todays_specials', rows => 
        rows.map(r => ({ id: r['id'], dish_name: r['name'], short_description: r['highlight'], active: true, media: { media_url: r['media_url'], media_type: 'image' } }))
      );
      if (todaysSpecials && todaysSpecials.length > 0) this._todaysSpecials.set(todaysSpecials);

      const featuredItems = await this.sheetService.fetchTab<FeaturedItem>('featured_items', rows => 
        rows.map(r => ({
          id: r['id'], name: r['name'], description: r['description'],
          chef_note: r['chef_note'] || '', badge: r['badge'] || '',
          media: { media_url: r['media_url'], media_type: 'image' },
          active: true
        }))
      );
      if (featuredItems && featuredItems.length > 0) this._featuredItems.set(featuredItems);

      const categories = await this.sheetService.fetchTab<Category>('categories', rows => 
        rows.map((r, i) => ({ id: r['id'], name: r['name'], description: r['description'], active: true, display_order: i, icon_url: r['icon_url'] || '', cover: { media_url: r['cover_url'] || '', media_type: 'image' } }))
      );
      if (categories && categories.length > 0) this._categories.set(categories);

      const menuItems = await this.sheetService.fetchTab<MenuItem>('menu_items', rows => 
        rows.map((r, i) => ({
          id: r['id'], name: r['name'], description: r['description'], category_id: r['category_id'],
          price: r['price'] ? parseFloat(r['price']) : 0,
          veg_type: (r['veg_type'] || 'veg') as any, spice_level: (r['spice_level'] || 'medium') as any,
          serving: r['serving'], quantity: r['quantity'], ingredients: r['ingredients'],
          active: true, display_order: i, media: { media_url: r['media_url'], media_type: 'image' }
        }))
      );
      if (menuItems && menuItems.length > 0) this._menuItems.set(menuItems);

      const experienceItems = await this.sheetService.fetchTab<ExperienceItem>('experience', rows => 
        rows.map((r, i) => ({
          id: r['id'], title: r['title'], description: r['description'], media: { media_url: r['image_url'], media_type: 'image' },
          category: r['category'] || '',
          active: true, display_order: i
        }))
      );
      if (experienceItems && experienceItems.length > 0) this._experienceItems.set(experienceItems);

      const gallery = await this.sheetService.fetchTab<GalleryItem>('gallery', rows => 
        rows.map((r, i) => ({
          id: r['id'], category: r['category'], active: true, display_order: i,
          media: { media_url: r['media_url'], media_type: (r['media_type'] || 'image') as any }
        }))
      );
      if (gallery && gallery.length > 0) this._galleryItems.set(gallery);

      const reviews = await this.sheetService.fetchTab<Review>('reviews', rows => 
        rows.map((r, i) => ({
          id: r['id'], customer_name: r['customer_name'], rating: r['rating'] ? parseInt(r['rating'], 10) : 5,
          review: r['review'], date: r['date'], active: true, display_order: i
        }))
      );
      if (reviews && reviews.length > 0) this._reviews.set(reviews);

    } catch (e) {
      console.warn('Failed to fetch from Google Sheets', e);
    } finally {
      this._loaded.set(true);
    }
  }

  getMenuItemsByCategory(categoryId: string): MenuItem[] {
    return this.menuItems().filter(item => item.category_id === categoryId);
  }

  getGalleryByCategory(category: string): GalleryItem[] {
    if (category === 'All') return this.galleryItems();
    return this.galleryItems().filter(item => item.category === category);
  }
}
