import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skill-tag',
  imports: [],
  templateUrl: './skill-tag.html',
})
export class SkillTag {

  @Input({ required: true }) label!: string;

}