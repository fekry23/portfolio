import { Component, signal } from '@angular/core';
import { skillGroups } from '../../../data/skills';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly groups = skillGroups;
  /** Skills shown before the button. */
  protected readonly limit = 3;
  protected readonly opened = signal<string[]>([]);

  protected toggle(name: string): void {
    this.opened.update((names) =>
      names.includes(name) ? names.filter((other) => other !== name) : [...names, name],
    );
  }
}
