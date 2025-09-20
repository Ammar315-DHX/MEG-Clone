import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  title: string;
  price: string;
  image: string;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private storageKey = 'cart:v2';
  private expiryMs = 3 * 60 * 60 * 1000; // 3 hours
  private items: CartItem[] = [];
  private items$ = new BehaviorSubject<CartItem[]>([]);
  private expiryTimer: any;

  constructor() {
    // Load any existing cart from localStorage (support v1 migration)
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const data = JSON.parse(raw);
        if (Array.isArray(data)) {
          // Migration from v1 (array only)
          this.items = data as CartItem[];
          this.persist({ items: this.items, updatedAt: Date.now() });
        } else if (data && Array.isArray(data.items)) {
          this.items = data.items as CartItem[];
          const updatedAt = typeof data.updatedAt === 'number' ? data.updatedAt : Date.now();
          if (Date.now() - updatedAt >= this.expiryMs) {
            this.items = [];
            this.persist({ items: this.items, updatedAt: Date.now() });
          } else {
            this.scheduleExpiry(updatedAt);
          }
        }
      }
    } catch (_) {
      this.items = [];
    }
    this.items$.next([...this.items]);
  }

  addToCart(item: CartItem) {
    const existing = this.items.find(i => i.title === item.title);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.items.push({ ...item });
    }
    this.sync();
  }

  getItems() {
    return [...this.items];
  }

  getItems$() {
    return this.items$.asObservable();
  }

  getUniqueCount() {
    return this.items.length;
  }

  updateQuantity(item: CartItem, qty: number) {
    const target = this.items.find(i => i.title === item.title);
    if (target) {
      target.quantity = Math.max(1, qty);
      this.sync();
    }
  }

  clearCart() {
    this.items = [];
    this.sync();
  }

  removeItem(item: CartItem) {
    this.items = this.items.filter(i => i.title !== item.title);
    this.sync();
  }

  private sync() {
    this.persist({ items: this.items, updatedAt: Date.now() });
    // Reset expiry timer from now
    this.scheduleExpiry(Date.now());
    this.items$.next([...this.items]);
  }

  private persist(payload: { items: CartItem[]; updatedAt: number }) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(payload));
    } catch (_) {
      // ignore storage errors (quota, disabled, etc.)
    }
  }

  private scheduleExpiry(updatedAt: number) {
    const remaining = Math.max(0, updatedAt + this.expiryMs - Date.now());
    if (this.expiryTimer) {
      clearTimeout(this.expiryTimer);
    }
    this.expiryTimer = setTimeout(() => {
      this.items = [];
      this.persist({ items: this.items, updatedAt: Date.now() });
      this.items$.next([]);
    }, remaining);
  }
}