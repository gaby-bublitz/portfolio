import { Component, Input } from '@angular/core';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-section-header',
  imports: [],
  templateUrl: './section-header.html',
})
export class SectionHeader {

  @Input({ required: true }) number!: string;
  @Input({ required: true }) title!: string;
  @Input() subtitle?: string;

}
