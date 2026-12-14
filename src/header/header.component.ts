import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LOCATIONS } from '../interfaces/ILocation';
import { MEMBERS } from '../interfaces/IMember';
import { NAVIGATORS } from '../interfaces/INavigation';
import { RouterLink, RouterLinkActive } from '@angular/router';

const today = new Date();
const month = today.getMonth();
const year = today.getFullYear();

@Component({
  selector: 'app-header',
  imports: [
    DatePipe,
    FormsModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ReactiveFormsModule,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  providers: [DatePipe],
})
export class HeaderComponent {
  companyLabelUrl: string = '/images/label-icon.svg';
  companyName: string = 'румтибет';
  timer: any = null;
  clicker: number = 0;
  dateDisplay: string = '';
  nameButton: string = 'Показать дату';
  formLocation: string = '';
  formMember: string = '';
  liveInput!: string;

  locations = LOCATIONS;
  members = MEMBERS;
  navigators = NAVIGATORS;

  readonly minDate = new Date();
  readonly campaignOne = new FormGroup({
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });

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
