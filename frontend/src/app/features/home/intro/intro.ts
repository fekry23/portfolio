import { Component, signal } from '@angular/core';
import { siGithub } from 'simple-icons';
import { mainSkills } from '../../../data/skills';

@Component({
  selector: 'app-intro',
  templateUrl: './intro.html',
  styleUrl: './intro.scss',
})
export class Intro {
  protected readonly skills = mainSkills.slice(0, 5);
  /** Shown by the button. */
  protected readonly moreSkills = mainSkills.slice(5);
  protected readonly open = signal(false);
  protected readonly links = [
    { name: 'GitHub', url: 'https://github.com/fekry23', icon: siGithub.path },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/fekry-saharudin',
      icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
    },
    {
      name: 'Email',
      url: 'mailto:fekrysaharudins@gmail.com',
      icon: 'M1.800 3.500h20.400A1.800 1.800 0 0 1 24 5.300v.5l-12 7.400L0 5.800v-.5a1.800 1.800 0 0 1 1.800-1.800M0 8.100v10.600a1.800 1.800 0 0 0 1.800 1.800h20.400a1.800 1.800 0 0 0 1.800-1.800V8.100l-12 7.400z',
    },
  ];
}
