import { Component } from '@angular/core';
import { Footer } from '../../layout/footer/footer';
import { Education } from './education/education';
import { Experience } from './experience/experience';
import { Intro } from './intro/intro';
import { Projects } from './projects/projects';
import { Skills } from './skills/skills';

@Component({
  selector: 'app-home',
  imports: [Education, Experience, Footer, Intro, Projects, Skills],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
