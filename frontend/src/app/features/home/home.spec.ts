import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { experience } from '../../data/experience';
import { projects } from '../../data/projects';
import { Footer } from '../../layout/footer/footer';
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

  it('shows the main tools with their logos on the first screen', () => {
    const tools = [...page.querySelectorAll('#home li')];
    expect(tools.length).toBe(6);
    for (const tool of tools) expect(tool.querySelector('path')!.getAttribute('d')).toBeTruthy();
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

  it('shows every diagram with a description', () => {
    const images = [...page.querySelectorAll('figure img')];
    expect(images.length).toBe(projects.flatMap((p) => p.diagrams).length);
    for (const image of images) expect(image.getAttribute('alt')).toBeTruthy();
  });

  it('closes a diagram when clicking outside it, but not inside', () => {
    const viewer = page.querySelector('dialog')!;
    viewer.close = vi.fn();
    vi.spyOn(viewer, 'getBoundingClientRect').mockReturnValue(new DOMRect(100, 100, 200, 200));
    viewer.dispatchEvent(new MouseEvent('click', { clientX: 150, clientY: 150 }));
    expect(viewer.close).not.toHaveBeenCalled();
    viewer.dispatchEvent(new MouseEvent('click', { clientX: 50, clientY: 150 }));
    expect(viewer.close).toHaveBeenCalledOnce();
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

  it('has a section for every menu link', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const header = fixture.nativeElement as HTMLElement;
    page.append(TestBed.createComponent(Footer).nativeElement);
    const links = [...header.querySelectorAll('nav a')].map((a) => a.getAttribute('href')!);
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(page.querySelector(link), link).not.toBeNull();
  });
});
