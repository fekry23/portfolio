import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { certifications, education, school } from '../../../data/education';

@Component({
  selector: 'app-education',
  imports: [NgTemplateOutlet],
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  protected readonly school = school;
  protected readonly education = education;
  protected readonly certifications = certifications;
}
