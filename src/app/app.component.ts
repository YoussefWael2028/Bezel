import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { HeroComponent } from '../hero/hero.component';
import { AboutComponent } from '../about/about.component';
import { TeamComponent } from "../team/team.component";
import { ServicesComponent } from '../services/services.component';
import { PricingComponent } from "../pricing/pricing.component";
import { TestimonialsComponent } from "../testimonials/testimonials.component";
import { ContactComponent } from "../contact/contact.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, RouterOutlet, HeroComponent, AboutComponent, TeamComponent, ServicesComponent, PricingComponent, TestimonialsComponent, ContactComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Bezel';
}
