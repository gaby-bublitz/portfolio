import { Component } from '@angular/core';
import { SectionHeader } from '../../components/section-header/section-header';
import { CONTACTS_DATA } from '../../data/portfolio.data';
import { ContactLink } from '../../models/portfolio.models';

@Component({
  selector: 'app-contact',
  imports: [SectionHeader],
  templateUrl: './contact.html',
})
export class Contact {

  readonly contacts: ContactLink[] = CONTACTS_DATA;

}