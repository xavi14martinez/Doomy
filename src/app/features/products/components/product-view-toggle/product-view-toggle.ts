import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/** Available product catalogue view modes. */
export type ProductViewMode = 'list' | 'grid';

/**
 * Allows users to switch between list and grid product layouts.
 * The parent component owns the selected mode and its persistence.
 */
@Component({
  selector: 'app-product-view-toggle',
  standalone: true,
  templateUrl: './product-view-toggle.html',
  styleUrl: './product-view-toggle.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductViewToggle {
  /** Currently selected product view mode. */
  viewMode = input.required<ProductViewMode>();

  /** Emits the requested view mode when a button is selected. */
  viewModeChange = output<ProductViewMode>();
}
