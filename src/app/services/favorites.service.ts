import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface FavoriteItem {
  title: string;
  description?: string;
  price: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private storageKey = 'favorites:v1';
  private items: FavoriteItem[] = [];
  private items$ = new BehaviorSubject<FavoriteItem[]>([]);

  constructor() {
    // Load from localStorage at startup
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as FavoriteItem[];
        if (Array.isArray(parsed)) {
          this.items = parsed;
        }
      }
    } catch (_) {
      // ignore corrupt storage
      this.items = [];
    }
    this.items$.next([...this.items]);
  }

  getItems(): FavoriteItem[] { return [...this.items]; }
  getItems$() { return this.items$.asObservable(); }

  isFavorite(title: string): boolean {
    return this.items.some(it => it.title === title);
  }

  add(item: FavoriteItem) {
    if (!this.isFavorite(item.title)) {
      this.items.push({ ...item });
      this.sync();
    }
  }

  remove(title: string) {
    this.items = this.items.filter(it => it.title !== title);
    this.sync();
  }

  toggle(item: FavoriteItem) {
    if (this.isFavorite(item.title)) {
      this.remove(item.title);
    } else {
      this.add(item);
    }
  }

  private sync() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch (_) {
      // storage may be full or blocked; ignore to avoid app crash
    }
    this.items$.next([...this.items]);
  }
}