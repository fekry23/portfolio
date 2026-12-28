import { Component } from '@angular/core';
import { skillGroups } from '../../../data/skills';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly groups = skillGroups;
}
