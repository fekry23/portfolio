import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { experience } from '../../data/experience';
import { projects } from '../../data/projects';
import { skillGroups } from '../../data/skills';
import { Header } from '../../layout/header/header';

describe('Home page', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    page = (await RouterTestingHarness.create('/')).routeNativeElement!;
  });

  const headings = (section: string) =>
    [...page.querySelectorAll(`${section} h3`)].map((h) => h.textContent);

  it('shows every job and project', () => {
    expect(headings('#experience')).toEqual(experience.map((j) => j.company));
    expect(headings('#projects')).toEqual(projects.map((p) => p.name));
  });

  it('shows five main tools with their logos, and the rest with the more button', async () => {
    const tools = [...page.querySelectorAll('#home li:not(.more)')];
    const shown = () => tools.filter((tool) => !tool.closest('[hidden]')).length;
    for (const tool of tools) expect(tool.querySelector('path')!.getAttribute('d')).toBeTruthy();
    expect(shown()).toBe(5);

    const button = page.querySelector<HTMLButtonElement>('#home button')!;
    expect(button.textContent).toContain('+5');
    button.click();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(shown()).toBe(10);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(shown()).toBe(5);
  });

  it('opens the latest job, then all or none with the button', async () => {
    const button = page.querySelector<HTMLButtonElement>('#experience button')!;
    const open = () => [...page.querySelectorAll('details')].map((d) => d.open);
    const press = async () => {
      button.click();
      await TestBed.inject(ApplicationRef).whenStable();
    };
    expect(open()).toEqual(experience.map((_, i) => i === 0));
    await press();
    expect(open()).toEqual(experience.map(() => true));
    expect(button.textContent).toContain('Collapse all');
    await press();
    expect(open()).toEqual(experience.map(() => false));
    expect(button.textContent).toContain('Expand all');
  });

  it('keeps a job open until its closing animation ends', async () => {
    const job = page.querySelector('details')!;
    let finish!: () => void;
    const finished = new Promise<void>((resolve) => (finish = resolve));
    vi.stubGlobal('matchMedia', () => ({ matches: false })); // jsdom has neither of these
    Object.assign(job.querySelector('.fold')!, {
      getAnimations: () => [],
      animate: () => ({ finished }),
    });
    job.querySelector('summary')!.click();
    expect(job.open).toBe(true);
    finish();
    await vi.waitFor(() => expect(job.open).toBe(false));
    vi.unstubAllGlobals();
  });

  it('applies a tap on a job that Angular replays after the page loads', () => {
    const job = page.querySelectorAll('details')[1];
    const summary = job.querySelector('summary')!;
    const tap = new MouseEvent('click', { cancelable: true });
    tap.preventDefault = () => {
      throw new Error('not allowed during a replay');
    };
    Object.defineProperty(tap, 'eventPhase', { value: 101 });
    // The browser's own part of the tap is already over by the time it is replayed.
    summary.addEventListener('click', () => Event.prototype.preventDefault.call(tap));
    summary.dispatchEvent(tap);
    expect(job.open).toBe(true);
  });

  it('shows two results per job on phones, and the rest with the more button', async () => {
    const index = experience.findIndex((job) => job.results.length > 2);
    const job = page.querySelectorAll('#experience details')[index];
    const hidden = () => job.querySelectorAll('li[hidden]').length;
    expect(hidden()).toBe(experience[index].results.length - 2);
    job.querySelector<HTMLButtonElement>('.more')!.click();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(hidden()).toBe(0);
    expect(page.querySelectorAll('#experience .more').length).toBe(
      experience.filter((other) => other.results.length > 2).length,
    );
  });

  it('shows three skills per group, and the rest with the more button', async () => {
    const groups = [...page.querySelectorAll('#skills .groups > div')];
    const shown = (group: Element) => group.querySelectorAll('li:not([hidden])').length;
    groups.forEach((group, i) => {
      expect(shown(group)).toBe(3);
      expect(!!group.querySelector('button')).toBe(skillGroups[i].skills.length > 3);
    });

    const index = groups.findIndex((group) => group.querySelector('button'));
    const button = groups[index].querySelector('button')!;
    button.click();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(shown(groups[index])).toBe(skillGroups[index].skills.length);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(shown(groups[index])).toBe(3);
  });

  it('shows every diagram with a description', () => {
    const images = [...page.querySelectorAll('figure img')];
    expect(images.length).toBe(projects.flatMap((p) => p.diagrams).length);
    for (const image of images) expect(image.getAttribute('alt')).toBeTruthy();
  });

  it('closes a diagram when clicking outside it, but not inside, after its animation', async () => {
    const viewer = page.querySelector('dialog')!;
    let finish!: (animation: Animation) => void;
    const finished = new Promise<Animation>((resolve) => (finish = resolve));
    viewer.close = vi.fn();
    viewer.getAnimations = () => [{ finished } as Animation];
    vi.spyOn(viewer, 'getBoundingClientRect').mockReturnValue(new DOMRect(100, 100, 200, 200));
    viewer.dispatchEvent(new MouseEvent('click', { clientX: 150, clientY: 150 }));
    expect(viewer.close).not.toHaveBeenCalled();
    viewer.dispatchEvent(new MouseEvent('click', { clientX: 50, clientY: 150 }));
    expect(viewer.classList).toContain('closing');
    expect(viewer.close).not.toHaveBeenCalled();
    finish({} as Animation);
    await vi.waitFor(() => expect(viewer.close).toHaveBeenCalledOnce());
    expect(viewer.classList).not.toContain('closing');
  });

  it('switches the theme and remembers it', () => {
    const header = TestBed.createComponent(Header).nativeElement as HTMLElement;
    const root = document.documentElement;
    header.querySelector('button')!.click();
    expect(root.classList.contains('light')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('light');
    header.querySelector('button')!.click();
    expect(root.classList.contains('light')).toBe(false);
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('opens the phone menu with the burger button and closes it after picking a section', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    const header = fixture.nativeElement as HTMLElement;
    const menu = header.querySelector<HTMLElement>('header nav')!;
    expect(header.querySelector('.burger')!.getAttribute('popovertarget')).toBe(menu.id);
    menu.hidePopover = vi.fn(); // jsdom has no popovers
    menu.querySelector('a')!.click();
    expect(menu.hidePopover).toHaveBeenCalledOnce();
  });

  it('swaps the top menu for the side dashes after scrolling', async () => {
    const header = TestBed.createComponent(Header);
    await header.whenStable();
    expect(header.nativeElement.classList.contains('scrolled')).toBe(false);
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(500);
    window.dispatchEvent(new Event('scroll'));
    await header.whenStable();
    expect(header.nativeElement.classList.contains('scrolled')).toBe(true);
    vi.restoreAllMocks();
  });

  it('highlights the section being read, and Contact at the end of the page', async () => {
    const header = TestBed.createComponent(Header);
    document.body.append(page); // Angular detaches it when another component is created
    await header.whenStable();
    // A window 800px tall, and sections 1000px tall except Contact, which is too short to reach the top
    const ids = ['home', 'experience', 'skills', 'projects', 'education', 'contact'];
    let scrolled = 0;
    vi.spyOn(window, 'scrollY', 'get').mockImplementation(() => scrolled);
    vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(800);
    vi.spyOn(document.body, 'scrollHeight', 'get').mockReturnValue(5400);
    ids.forEach((id, i) =>
      vi
        .spyOn(document.getElementById(id)!, 'getBoundingClientRect')
        .mockImplementation(() => new DOMRect(0, i * 1000 - scrolled, 1000, 1000)),
    );
    const highlightedAt = async (position: number) => {
      scrolled = position;
      window.dispatchEvent(new Event('scroll'));
      await header.whenStable();
      return header.nativeElement.querySelector('.side [aria-current]')?.textContent.trim();
    };
    expect(await highlightedAt(0)).toBe('Home');
    expect(await highlightedAt(1700)).toBe('Experience'); // Skills is only coming into view
    expect(await highlightedAt(1900)).toBe('Skills');
    expect(await highlightedAt(4300)).toBe('Education');
    expect(await highlightedAt(4600)).toBe('Contact');
    vi.restoreAllMocks();
    page.remove();
  });

  it('has a section for every menu link', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const header = fixture.nativeElement as HTMLElement;
    const links = [...header.querySelectorAll('nav a')].map((a) => a.getAttribute('href')!);
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(page.querySelector(link), link).not.toBeNull();
  });
});
