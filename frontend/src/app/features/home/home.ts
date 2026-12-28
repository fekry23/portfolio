import { Component } from '@angular/core';
import { Experience } from './experience/experience';
import { Intro } from './intro/intro';
import { Projects } from './projects/projects';
import { Skills } from './skills/skills';

@Component({
  selector: 'app-home',
  imports: [Experience, Intro, Projects, Skills],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
