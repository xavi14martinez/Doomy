import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

/**
 * Displays the shopping cart navigation link and its item counter.
 * Cart state is provided by the parent component.
 */
@Component({
  selector: 'app-cart-button',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './cart-button.html',
  styleUrl: './cart-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartButton {
  /** Total number of individual units currently in the cart. */
  itemCount = input(0);
}
