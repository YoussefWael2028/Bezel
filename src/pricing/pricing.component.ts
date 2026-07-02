import { Component } from '@angular/core';
import { PricingCardComponent } from "../pricing-card/pricing-card.component";
interface PricingTier {
  name: string;
  price: number;
  features: string[];
  isHighlighted: boolean;
}
@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [PricingCardComponent],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css'
})
export class PricingComponent {
  pricingTiers: PricingTier[] = [
    {
      name: 'Starter',
      price: 9,
      features: ['Unlimited Connections', '24/7 Support', 'Full SSL Protection', 'Unlimited Channels'],
      isHighlighted: false
    },
    {
      name: 'Silver',
      price: 19,
      features: ['Unlimited Connections', '24/7 Support', 'Full SSL Protection', 'Unlimited Channels'],
      isHighlighted: false
    },
    {
      name: 'Gold',
      price: 29,
      features: ['Unlimited Connections', '24/7 Support', 'Full SSL Protection', 'Unlimited Channels'],
      isHighlighted: true
    },
    {
      name: 'Platinum',
      price: 49,
      features: ['Unlimited Connections', '24/7 Support', 'Full SSL Protection', 'Unlimited Channels'],
      isHighlighted: false
    }
  ];
}
