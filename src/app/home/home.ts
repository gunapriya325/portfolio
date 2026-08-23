import { Component } from '@angular/core';

import { About } from '../about/about';
import { Skill } from '../skill/skill';
import { Projects } from '../projects/projects';
import { Experience } from '../experience/experience';
import { Certificates } from '../certificates/certificates';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [About, Skill, Projects, Experience, Certificates, Contact],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }
}
