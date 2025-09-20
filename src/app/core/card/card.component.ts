import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesService } from '../../services/favorites.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
})
export class CardComponent implements OnInit, OnDestroy {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() price: string = '';
  @Input() image: string = '';
  @Input() favorite = false;

  @Output() addToCart = new EventEmitter();

  private favSub?: Subscription;

  constructor(private favs: FavoritesService) {}

  ngOnInit(): void {
    // Set initial state
    this.favorite = this.favs.isFavorite(this.title);
    // React to future changes anywhere in the app (e.g., Favourite page removals)
    this.favSub = this.favs.getItems$().subscribe(() => {
      this.favorite = this.favs.isFavorite(this.title);
    });
  }

  toggleFavorite() {
    this.favs.toggle({ title: this.title, description: this.description, price: this.price, image: this.image });
    this.favorite = this.favs.isFavorite(this.title);
  }

  ngOnDestroy(): void {
    this.favSub?.unsubscribe();
  }

  onAddToCart() {
    this.addToCart.emit({
      title: this.title,
      price: this.price,
      image: this.image,
      quantity: 1
    });
  }
}