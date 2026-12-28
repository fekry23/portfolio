import { Component, ElementRef, signal, viewChildren } from '@angular/core';
import { experience } from '../../../data/experience';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly jobs = experience;
  protected readonly allOpen = signal(false);
  private readonly rows = viewChildren<ElementRef<HTMLDetailsElement>>('row');

  protected toggleAll(): void {
    const open = !this.everyRowOpen();
    for (const row of this.rows()) row.nativeElement.open = open;
    this.allOpen.set(open);
  }

  protected everyRowOpen(): boolean {
    return this.rows().every((row) => row.nativeElement.open);
  }
}
