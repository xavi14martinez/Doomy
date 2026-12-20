import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/**
 * Displays reusable pagination controls.
 * The parent component owns the pagination state and handles navigation.
 */
@Component({
  selector: 'app-pagination',
  standalone: true,
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pagination {
  /** Current page number, starting at one. */
  currentPage = input(1);

  /** Total number of pages available. */
  totalPages = input(1);

  /** Number of items displayed on the current page. */
  itemCount = input(0);

  /** Total number of items matching the current query. */
  totalItems = input(0);

  /** Indicates whether navigation to the previous page is possible. */
  canGoPrevious = input(false);

  /** Indicates whether navigation to the next page is possible. */
  canGoNext = input(false);

  /** Disables navigation while the parent is loading new data. */
  disabled = input(false);

  /** Emits when the user requests the previous page. */
  previousPage = output<void>();

  /** Emits when the user requests the next page. */
  nextPage = output<void>();
}
