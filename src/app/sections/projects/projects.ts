import { Component } from '@angular/core';
import { SectionHeader } from '../../components/section-header/section-header';
import { SkillTag } from '../../components/skill-tag/skill-tag';
import { PROJECTS_DATA } from '../../data/portfolio.data';
import { Project } from '../../models/portfolio.models';

@Component({
  selector: 'app-projects',
  imports: [SectionHeader, SkillTag],
  templateUrl: './projects.html',
})
export class Projects {

  readonly projects: Project[] = PROJECTS_DATA;
  selectedProject: Project | null = null;

  openModal(project: Project): void {
    this.selectedProject = project;
  }

  closeModal(): void {
    this.selectedProject = null;
  }

}