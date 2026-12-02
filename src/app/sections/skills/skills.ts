import { Component } from '@angular/core';
import { SectionHeader } from '../../components/section-header/section-header';
import { SkillTag } from '../../components/skill-tag/skill-tag';
import { SKILLS_DATA } from '../../data/portfolio.data';
import { SkillCategory } from '../../models/portfolio.models';

@Component({
  selector: 'app-skills',
  imports: [SectionHeader, SkillTag],
  templateUrl: './skills.html',
})
export class Skills {

  readonly categories: SkillCategory[] = SKILLS_DATA;

}