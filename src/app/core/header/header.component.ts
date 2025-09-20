import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { IonHeader, IonToolbar, IonButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { cartOutline } from 'ionicons/icons';
import { Router } from '@angular/router';
import { CartService } from 'src/app/services/cartservice';
addIcons({
  'cart-outline': cartOutline,
});
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonButton, CommonModule],
})
export class HeaderComponent implements OnInit {

  @Output() cartClick = new EventEmitter<void>();
  cartCount = 0;

  constructor(private router: Router, private cartService: CartService) { }

  ngOnInit() {
    this.cartService.getItems$().subscribe(items => {
      this.cartCount = items.length; // distinct products only
    });
  }

  register() {
    this.router.navigate(['/profile']);
  }

  openCart() {
    this.cartClick.emit();
  }

  openFavourite() {
    this.router.navigate(['/favourite']);
  }

}
