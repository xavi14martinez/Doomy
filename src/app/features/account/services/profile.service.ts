import { isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

import { DEMO_USER_PROFILE, type UserProfile } from '../models/user-profile';

/** Local storage key used to persist the demo customer profile. */
const PROFILE_STORAGE_KEY = 'doomy-profile';

/**
 * Manages the authenticated demo customer's profile.
 *
 * Profile information is persisted locally because this project
 * does not currently have a backend or authentication service.
 */
@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly profileState = signal<UserProfile>(this.loadProfile());

  /** Current customer profile. */
  readonly profile = this.profileState.asReadonly();

  /** Customer's full name, with whitespace normalized. */
  readonly fullName = computed(() => {
    const { firstName, lastName } = this.profileState();

    return `${firstName} ${lastName}`.trim();
  });

  /** Initials used by the account avatar. */
  readonly initials = computed(() => {
    const { firstName, lastName } = this.profileState();

    const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`;

    return initials.toUpperCase() || 'U';
  });

  /**
   * Updates the customer profile and persists the new information.
   */
  updateProfile(profile: UserProfile): void {
    const normalizedProfile = this.normalizeProfile(profile);

    this.profileState.set(normalizedProfile);
    this.persistProfile(normalizedProfile);
  }

  /**
   * Restores the saved profile or returns the demo account defaults.
   */
  private loadProfile(): UserProfile {
    if (!this.isBrowser) {
      return structuredClone(DEMO_USER_PROFILE);
    }

    try {
      const storedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);

      if (!storedProfile) {
        return structuredClone(DEMO_USER_PROFILE);
      }

      const parsedProfile: unknown = JSON.parse(storedProfile);

      if (!this.isValidProfile(parsedProfile)) {
        return structuredClone(DEMO_USER_PROFILE);
      }

      return this.normalizeProfile(parsedProfile);
    } catch {
      return structuredClone(DEMO_USER_PROFILE);
    }
  }

  /**
   * Checks that persisted data contains the expected profile structure.
   */
  private isValidProfile(value: unknown): value is UserProfile {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const profile = value as Record<string, unknown>;
    const address = profile['address'];

    if (typeof address !== 'object' || address === null) {
      return false;
    }

    const shippingAddress = address as Record<string, unknown>;

    const profileFields = ['firstName', 'lastName', 'email', 'phone'];

    const addressFields = ['fullName', 'street', 'city', 'postalCode', 'province', 'phone'];

    return (
      profileFields.every((field) => typeof profile[field] === 'string') &&
      addressFields.every((field) => typeof shippingAddress[field] === 'string')
    );
  }

  /**
   * Removes unnecessary surrounding whitespace from profile fields.
   */
  private normalizeProfile(profile: UserProfile): UserProfile {
    const firstName = profile.firstName.trim();
    const lastName = profile.lastName.trim();

    return {
      firstName,
      lastName,
      email: profile.email.trim(),
      phone: profile.phone.trim(),
      address: {
        fullName: profile.address.fullName.trim() || `${firstName} ${lastName}`.trim(),
        street: profile.address.street.trim(),
        city: profile.address.city.trim(),
        postalCode: profile.address.postalCode.trim(),
        province: profile.address.province.trim(),
        phone: profile.address.phone.trim(),
      },
    };
  }

  /**
   * Saves the profile in browser local storage.
   */
  private persistProfile(profile: UserProfile): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Keep the in-memory profile available if browser storage is unavailable.
    }
  }
}
