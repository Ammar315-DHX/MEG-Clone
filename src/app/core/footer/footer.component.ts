import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonGrid, IonRow, IonCol } from '@ionic/angular/standalone';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  imports: [IonGrid, IonRow, IonCol, CommonModule],
})
export class FooterComponent {
  @Input() company = 'MEG';
  @Input() phone = '+923335555526';
  @Input() email = 'support@megpakistan.com';
  @Input() address = 'MEG DHA RAYA - Cp-45 Fairways Commercial Sector, M Raya Golf Resort, DHA Phase 6, Lahore';
  @Input() days = 'Monday - Sunday';
  @Input() timing = '11:00 AM - 03:40 AM';

  @Output() goTop = new EventEmitter<void>();

  onGoTop() {
    this.goTop.emit();
  }
}
