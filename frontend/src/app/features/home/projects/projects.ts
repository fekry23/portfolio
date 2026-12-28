import { Component } from '@angular/core';
import { projects } from '../../../data/projects';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = projects;

  /** Closes the viewer when the click lands on the dark area around it. */
  protected closeFromOutside({ target, clientX, clientY }: MouseEvent, viewer: HTMLDialogElement) {
    const { left, right, top, bottom } = viewer.getBoundingClientRect();
    const inside = clientX >= left && clientX <= right && clientY >= top && clientY <= bottom;
    if (target === viewer && !inside) viewer.close();
  }
}
