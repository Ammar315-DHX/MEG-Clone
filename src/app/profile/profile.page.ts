import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonSegment, IonSegmentButton, IonLabel } from '@ionic/angular/standalone';
import { AuthService, UserProfile } from '../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonSegment, IonSegmentButton, IonLabel, CommonModule, FormsModule]
})
export class ProfilePage implements OnInit {
  mode: 'login' | 'register' = 'login';
  name = '';
  email = '';
  password = '';
  error = '';
  user: UserProfile | null = null;

  constructor(private auth: AuthService) { }

  ngOnInit() {
    this.auth.getUser$().subscribe(u => this.user = u);
  }

  switchMode(next: 'login' | 'register') {
    this.mode = next;
    this.error = '';
  }

  onSegmentChange(ev: CustomEvent) {
    const val = (ev.detail as any)?.value as 'login' | 'register';
    if (val === 'login' || val === 'register') {
      this.switchMode(val);
    }
  }

  submit() {
    this.error = '';
    if (this.mode === 'register') {
      const res = this.auth.register(this.name, this.email, this.password);
      if (!res.ok) { this.error = res.message || 'Registration failed'; return; }
    } else {
      const res = this.auth.login(this.email, this.password);
      if (!res.ok) { this.error = res.message || 'Login failed'; return; }
    }
    // Clear inputs after success
    this.name = this.email = this.password = '';
  }

  logout() {
    this.auth.logout();
  }
}
