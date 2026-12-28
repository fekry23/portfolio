import { afterNextRender, Component, DOCUMENT, inject, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: { '(window:scroll)': 'onScroll()', '[class.scrolled]': 'scrolled()' },
})
export class Header {
  private readonly document = inject(DOCUMENT);

  protected readonly sections = [
    { id: 'home', name: 'Home' },
    { id: 'experience', name: 'Experience' },
    { id: 'skills', name: 'Skills' },
    { id: 'projects', name: 'Projects' },
    { id: 'education', name: 'Education' },
    { id: 'contact', name: 'Contact' },
  ];
  /** The top menu only shows on the home screen, or on phones behind the burger button. */
  protected readonly menu = this.sections.slice(1);
  protected readonly scrolled = signal(false);
  protected readonly current = signal('');

  constructor() {
    afterNextRender(() => this.onScroll()); // the page can open part-way down
  }

  protected onScroll(): void {
    const { scrollY, innerHeight } = this.document.defaultView!;
    this.scrolled.set(scrollY > 80);

    // The last section is too short to reach the top, so the end of the page counts as it.
    const atEnd = scrollY > 0 && scrollY + innerHeight >= this.document.body.scrollHeight - 2;
    const reached = this.sections.filter(({ id }) => {
      const top = this.document.getElementById(id)?.getBoundingClientRect().top;
      return atEnd || (top !== undefined && top < innerHeight / 4);
    });
    this.current.set(reached.at(-1)?.id ?? '');
  }

  /** Dark is the default. index.html applies the saved choice before the page shows. */
  protected switchTheme(): void {
    const apply = () => {
      const light = this.document.documentElement.classList.toggle('light');
      localStorage.setItem('theme', light ? 'light' : 'dark');
    };
    // Fades between themes in browsers that support it
    if ('startViewTransition' in this.document) this.document.startViewTransition(apply);
    else apply();
  }
}
