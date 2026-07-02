import { Component,input } from '@angular/core';
interface PricingTier {
  name: string;
  price: number;
  features: string[];
  isHighlighted: boolean;
}
@Component({
  selector: 'app-pricing-card',
  standalone: true,
  imports: [],
  templateUrl: './pricing-card.component.html',
  styleUrl: './pricing-card.component.css'
})
export class PricingCardComponent {
tier = input.required<PricingTier>();
}
