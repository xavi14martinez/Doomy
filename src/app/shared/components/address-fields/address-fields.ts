import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
} from '@angular/core';
import { ControlContainer, FormsModule } from '@angular/forms';

import type { ShippingAddress } from '../../../features/orders/models/order';

/**
 * Shared address form fields used by the profile and checkout features.
 * Controls are registered in the parent Angular form.
 */
@Component({
  selector: 'app-address-fields',
  imports: [FormsModule],
  templateUrl: './address-fields.html',
  styleUrl: './address-fields.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  viewProviders: [
    {
      provide: ControlContainer,
      useFactory: () => inject(ControlContainer, { skipSelf: true }),
    },
  ],
})
export class AddressFields {
  @Input({ required: true }) address!: ShippingAddress;

  @Input() variant: 'profile' | 'checkout' = 'checkout';

  @Input() namePrefix = '';

  @Output() addressChange = new EventEmitter<void>();

  /**
   * Builds the Angular Forms control name.
   * Only fullName and phone need a prefix to avoid collisions
   * with the personal information fields in the profile form.
   */
  protected controlName(field: string): string {
    const requiresPrefix = field === 'fullName' || field === 'phone';

    return this.namePrefix && requiresPrefix
      ? `${this.namePrefix}${field.charAt(0).toUpperCase()}${field.slice(1)}`
      : field;
  }
}
