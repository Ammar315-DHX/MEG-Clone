import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonButton } from '@ionic/angular/standalone';
import { CartService, CartItem } from '../services/cartservice';
@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.page.html',
  styleUrls: ['./checkout.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonButton, CommonModule, FormsModule]
})
export class CheckoutPage implements OnInit {
  items: CartItem[] = [];
  showThankYou = false;

  constructor(private cart: CartService, private router: Router) { }

  ngOnInit() {
    this.items = this.cart.getItems();
    this.cart.getItems$().subscribe(list => this.items = list);
  }

  increaseQty(it: CartItem) {
    this.cart.updateQuantity(it, it.quantity + 1);
  }

  decreaseQty(it: CartItem) {
    this.cart.updateQuantity(it, it.quantity - 1);
  }

  private parsePrice(value: string): number {
    const cleaned = (value || '').replace(/Rs\./gi, '').replace(/,/g, '').trim();
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  }

  get subtotal(): number {
    return this.items.reduce((sum, it) => sum + this.parsePrice(it.price) * (it.quantity || 0), 0);
  }

  get deliveryCharges(): number { return this.items.length ? 100 : 0; }

  get grandTotal(): number { return this.subtotal + this.deliveryCharges; }

  getDescription(title: string): string {
    return '';
  }

  addMoreItems() { this.router.navigate(['/home']); }

  placeOrder() {
    this.showThankYou = true;
    setTimeout(() => {
      this.showThankYou = false;
      this.cart.clearCart();
      this.router.navigate(['/home']);
    }, 2000);
  }

  register() {
    this.router.navigate(['/profile'])
  }
}
