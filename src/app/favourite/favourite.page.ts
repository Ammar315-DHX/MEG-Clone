import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar } from '@ionic/angular/standalone';
import { FavoritesService, FavoriteItem } from '../services/favorites.service';

@Component({
  selector: 'app-favourite',
  templateUrl: './favourite.page.html',
  styleUrls: ['./favourite.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, CommonModule, FormsModule]
})
export class FavouritePage implements OnInit {
  items: FavoriteItem[] = [];

  constructor(private favs: FavoritesService) { }

  ngOnInit() {
    this.items = this.favs.getItems();
    this.favs.getItems$().subscribe(list => this.items = list);
  }

  remove(title: string) {
    this.favs.remove(title);
  }
}
