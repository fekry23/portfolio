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
  /** Results shown on phones before the button. */
  protected readonly limit = 2;
  protected readonly showingMore = signal<string[]>([]);
  private readonly rows = viewChildren<ElementRef<HTMLDetailsElement>>('row');

  protected toggleAll(): void {
    const open = !this.everyRowOpen();
    for (const { nativeElement: row } of this.rows()) {
      if (this.isOpen(row) !== open) this.toggle(row);
    }
  }

  protected onRowClick(event: MouseEvent, row: HTMLDetailsElement): void {
    // Angular replays taps from before the page finished loading (phase 101). Loading put the row back
    // to how it started, so apply the tap again, without the animation.
    if (event.eventPhase === 101) {
      row.open = !row.open;
      return;
    }
    event.preventDefault();
    this.toggle(row);
  }

  /** Slides a job open or closed. In code, because Safari can't animate to an automatic height in CSS. */
  protected async toggle(row: HTMLDetailsElement): Promise<void> {
    const open = !this.isOpen(row);
    const fold = row.querySelector<HTMLElement>('.fold')!;
    const from = row.open ? fold.offsetHeight : 0; // part-way, if it is still moving
    row.open = true;
    row.classList.toggle('closing', !open);
    this.allOpen.set(this.everyRowOpen());

    if ('animate' in fold && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const animation of fold.getAnimations()) animation.cancel();
      const heights = [from, open ? fold.offsetHeight : 0];
      const frames = heights.map((height) => ({ height: `${height}px`, overflow: 'clip' }));
      try {
        await fold.animate(frames, { duration: 350, easing: 'ease' }).finished;
      } catch {
        return; // another click took over
      }
    }
    if (!open) {
      row.open = false;
      row.classList.remove('closing');
    }
  }

  protected toggleMore(company: string): void {
    this.showingMore.update((names) =>
      names.includes(company) ? names.filter((other) => other !== company) : [...names, company],
    );
  }

  protected everyRowOpen(): boolean {
    return this.rows().every((row) => this.isOpen(row.nativeElement));
  }

  private isOpen(row: HTMLDetailsElement): boolean {
    return row.open && !row.classList.contains('closing');
  }
}
