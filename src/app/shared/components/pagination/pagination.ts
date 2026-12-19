import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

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
  @Input() currentPage = 1;

  /** Total number of pages available. */
  @Input() totalPages = 1;

  /** Number of items displayed on the current page. */
  @Input() itemCount = 0;

  /** Total number of items matching the current query. */
  @Input() totalItems = 0;

  /** Indicates whether navigation to the previous page is possible. */
  @Input() canGoPrevious = false;

  /** Indicates whether navigation to the next page is possible. */
  @Input() canGoNext = false;

  /** Disables navigation while the parent is loading new data. */
  @Input() disabled = false;

  /** Emits when the user requests the previous page. */
  @Output() previousPage = new EventEmitter<void>();

  /** Emits when the user requests the next page. */
  @Output() nextPage = new EventEmitter<void>();
}
