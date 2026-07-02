import { Component, input } from '@angular/core';

interface TeamMember {
  image: string;
  name: string;
  position: string;
  visible: boolean;
}

@Component({
  selector: 'app-team-card',
  standalone: true,
  imports: [],
  templateUrl: './team-card.component.html',
  styleUrl: './team-card.component.css'
})
export class TeamCardComponent {
  member = input.required<TeamMember>();
  visible = input.required<boolean>();
}
