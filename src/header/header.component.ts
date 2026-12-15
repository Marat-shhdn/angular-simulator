import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NAVIGATORS } from '../interfaces/INavigation';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  providers: [DatePipe],
})
export class HeaderComponent {
  companyLabelUrl: string = '/images/label-icon.svg';
  companyName: string = 'румтибет';

  navigators = NAVIGATORS;
  timer: any = null;
  clicker: number = 0;
  dateDisplay: string = '';
  nameButton: string = 'Показать дату';

  constructor(private datePipe: DatePipe) {}

  substractOne(): void {
    if (this.timer) return;
    this.clicker--;
  }

  addOne(): void {
    if (this.timer) return;
    this.clicker++;
  }

  changeString(): void {
    if (!this.timer) {
      this.nameButton = 'Показать кликер';
      this.dateDisplay = this.datePipe.transform(new Date(), 'dd.MM.yyyy HH:mm:ss') || '';
      this.timer = setInterval(() => {
        this.dateDisplay = this.datePipe.transform(new Date(), 'dd.MM.yyyy HH:mm:ss') || '';
      }, 1000);
    } else {
      clearInterval(this.timer);
      this.timer = null;
      this.dateDisplay = '';
      this.nameButton = 'Показать дату';
    }
  }
}
