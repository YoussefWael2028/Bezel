import { Component, afterNextRender } from '@angular/core';
import { TeamCardComponent } from '../team-card/team-card.component';

interface TeamMember {
  image: string;
  name: string;
  position: string;
  visible: boolean;
}

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [TeamCardComponent],
  templateUrl: './team.component.html',
  styleUrl: './team.component.css'
})
export class TeamComponent {

  members: TeamMember[] = [
    { image: 'assets/imgs/team-1.jpg', name: 'Luke Cage', position: 'Founder & CEO', visible: false },
    { image: 'assets/imgs/team-2.jpg', name: 'Jessica Johns', position: 'Product Designer', visible: false },
    { image: 'assets/imgs/team-3.jpg', name: 'Matt Mardock', position: 'Lead Development', visible: false },
    { image: 'assets/imgs/team-4.jpg', name: 'Claire Temple', position: 'Sales Management', visible: false },
  ];

  constructor() {
    afterNextRender(() => {
      const section = document.querySelector('#team-section');
      if (!section) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.members.forEach((member, i) => {
              setTimeout(() => {
                member.visible = true;
              }, i * 200);
            });
            observer.disconnect();
          }
        });
      }, { threshold: 0.2 });

      observer.observe(section);
    });
  }
}
