import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AlertMessage } from '../../../../shared/components/alert-message/alert-message';
import { BrowserStorageService } from '../../../../shared/services/browser-storage.service';

/** Local storage key used to persist customer settings. */
const SETTINGS_STORAGE_KEY = 'doomy-settings';

/** Communication preferences available in the demo account. */
interface SettingsPreferences {
  orderUpdates: boolean;
  promotionalEmails: boolean;
}

/** Default preferences for a new demo account. */
const DEFAULT_PREFERENCES: SettingsPreferences = {
  orderUpdates: true,
  promotionalEmails: false,
};

/**
 * Allows customers to manage their account preferences.
 *
 * Preferences are stored locally. Since Doomy has no notification backend,
 * these settings are illustrative and do not trigger real messages.
 */
@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [RouterLink, AlertMessage],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPage {
  private readonly storage = inject(BrowserStorageService);

  /** Current communication preferences. */
  protected readonly preferences = signal<SettingsPreferences>(this.loadPreferences());

  /** Updates a preference and persists the new settings. */
  protected updatePreference(key: keyof SettingsPreferences, event: Event): void {
    const target = event.target;

    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const updatedPreferences = {
      ...this.preferences(),
      [key]: target.checked,
    };

    this.preferences.set(updatedPreferences);
    this.persistPreferences(updatedPreferences);
  }

  /** Restores saved preferences or returns the default configuration. */
  private loadPreferences(): SettingsPreferences {
    const storedPreferences = this.storage.get<unknown>(SETTINGS_STORAGE_KEY);

    if (!this.isValidPreferences(storedPreferences)) {
      return { ...DEFAULT_PREFERENCES };
    }

    return {
      orderUpdates: storedPreferences.orderUpdates,
      promotionalEmails: storedPreferences.promotionalEmails,
    };
  }

  /** Validates persisted preferences before using them. */
  private isValidPreferences(value: unknown): value is SettingsPreferences {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const preferences = value as Record<string, unknown>;

    return (
      typeof preferences['orderUpdates'] === 'boolean' &&
      typeof preferences['promotionalEmails'] === 'boolean'
    );
  }

  /** Saves the selected preferences in browser storage. */
  private persistPreferences(preferences: SettingsPreferences): void {
    this.storage.set(SETTINGS_STORAGE_KEY, preferences);
  }
}
