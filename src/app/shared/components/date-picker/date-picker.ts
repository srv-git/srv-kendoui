import { Component } from '@angular/core';
import { KENDO_DATEINPUTS } from '@progress/kendo-angular-dateinputs';

@Component({
  imports: [KENDO_DATEINPUTS],
  selector: 'app-date-picker',
  styleUrl: './date-picker.scss',
  templateUrl: './date-picker.html',
})
export class DatePicker {}
