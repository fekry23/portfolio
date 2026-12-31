import { Component } from '@angular/core';
import { projects } from '../../../data/projects';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = projects;

  /** Plays the closing animation first. CSS alone can't on iPhones, where Safari drops the popup at once. */
  protected async close(viewer: HTMLDialogElement) {
    viewer.classList.add('closing');
    await Promise.allSettled(
      viewer.getAnimations({ subtree: true }).map((animation) => animation.finished),
    );
    viewer.close();
    viewer.classList.remove('closing');
  }

  /** Closes the viewer when the click lands on the dark area around it. */
  protected closeFromOutside({ target, clientX, clientY }: MouseEvent, viewer: HTMLDialogElement) {
    const { left, right, top, bottom } = viewer.getBoundingClientRect();
    const inside = clientX >= left && clientX <= right && clientY >= top && clientY <= bottom;
    if (target === viewer && !inside) this.close(viewer);
  }
}
