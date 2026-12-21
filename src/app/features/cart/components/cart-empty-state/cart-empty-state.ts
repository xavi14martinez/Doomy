import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Displays the empty shopping cart message and a link to the catalogue.
 */
@Component({
  selector: 'app-cart-empty-state',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart-empty-state.html',
  styleUrl: './cart-empty-state.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartEmptyState {}
