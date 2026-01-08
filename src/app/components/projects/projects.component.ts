import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  specials = [
    { title: 'Ojja Merguez', desc: 'Traditional spicy delight' },
    { title: 'Couscous', desc: 'Friday classic' },
    { title: 'Lablebi', desc: 'Street food legend' }
  ];
}
