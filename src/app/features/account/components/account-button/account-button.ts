import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';

import { ProfileService } from '../../services/profile.service';

/**
 * Displays the account access button in the marketplace header.
 * Customer identity is provided by the shared profile service.
 */
@Component({
  selector: 'app-account-button',
  standalone: true,
  templateUrl: './account-button.html',
  styleUrl: './account-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountButton {
  private readonly profileService = inject(ProfileService);

  /** Indicates whether the account sidebar is currently open. */
  expanded = input(false);

  /** Notifies the parent when the user requests account access. */
  clicked = output<void>();

  /** Current customer identity displayed in the header. */
  protected readonly fullName = this.profileService.fullName;

  /** Current customer initials displayed in the avatar. */
  protected readonly initials = this.profileService.initials;

  /** Emits the account access request. */
  protected openAccount(): void {
    this.clicked.emit();
  }
}
