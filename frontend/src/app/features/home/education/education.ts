import { Component } from '@angular/core';
import { certifications, education } from '../../../data/education';

@Component({
  selector: 'app-education',
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  protected readonly groups = [
    { name: 'Education', items: education },
    { name: 'Certifications', items: certifications },
  ].filter((group) => group.items.length);
}
