import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Displays the simulated user's account options in a slide-in sidebar.
 * Authentication and account data are intentionally mocked in this demo.
 */
@Component({
  selector: 'app-account-sidebar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './account-sidebar.html',
  styleUrl: './account-sidebar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountSidebar {
  /** Controls whether the sidebar is visible. */
  open = input(false);

  /** Notifies the parent when the sidebar should close. */
  closed = output<void>();

  /** Requests the parent to close the sidebar. */
  protected close(): void {
    this.closed.emit();
  }

  /** Prevents clicks inside the panel from closing the overlay. */
  protected stopPropagation(event: MouseEvent): void {
    event.stopPropagation();
  }
}
