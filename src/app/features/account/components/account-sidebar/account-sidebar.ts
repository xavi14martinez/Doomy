import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProfileService } from '../../services/profile.service';

/**
 * Displays the customer's account options in a slide-in sidebar.
 * Customer information is shared with the profile and checkout features.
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
  private readonly profileService = inject(ProfileService);

  /** Controls whether the sidebar is visible. */
  open = input(false);

  /** Notifies the parent when the sidebar should close. */
  closed = output<void>();

  /** Current customer profile information. */
  protected readonly profile = this.profileService.profile;

  /** Current customer initials displayed in the avatar. */
  protected readonly initials = this.profileService.initials;

  /** Requests the parent to close the sidebar. */
  protected close(): void {
    this.closed.emit();
  }

  /** Prevents clicks inside the panel from closing the overlay. */
  protected stopPropagation(event: MouseEvent): void {
    event.stopPropagation();
  }
}
