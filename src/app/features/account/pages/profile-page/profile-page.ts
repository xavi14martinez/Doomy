import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { OrderService } from '../../../orders/services/order.service';
import { ProfileService } from '../../services/profile.service';
import { AddressFields } from '../../../../shared/components/address-fields/address-fields';
import type { UserProfile } from '../../models/user-profile';

/**
 * Allows customers to review and edit their personal and delivery information.
 * Profile changes are stored locally through ProfileService.
 */
@Component({
  selector: 'app-profile-page',
  imports: [FormsModule, RouterLink, AddressFields],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePage {
  /** Profile persistence and customer information service. */
  private readonly profileService = inject(ProfileService);

  /** Shared order history service. */
  private readonly orderService = inject(OrderService);

  /** Editable copy of the current customer profile. */
  protected readonly profile: UserProfile = structuredClone(this.profileService.profile());

  /** Number of orders registered by the customer. */
  protected readonly orderCount = this.orderService.orderCount;

  /** Indicates whether the profile has been successfully saved. */
  protected readonly saved = signal(false);

  /** Saves the edited customer information. */
  protected saveProfile(): void {
    this.profileService.updateProfile(this.profile);
    this.saved.set(true);
  }

  /** Clears the save confirmation when the customer edits a field. */
  protected onProfileChange(): void {
    this.saved.set(false);
  }
}
