import type { ShippingAddress } from '../../../shared/models/shipping-address';

/** Customer information stored by the local demo account. */
export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: ShippingAddress;
}

/** Preloaded customer profile for the authenticated demo experience. */
export const DEMO_USER_PROFILE: UserProfile = {
  firstName: 'Lucas',
  lastName: 'Fernández Vidal',
  email: 'lucas.fernandez@example.com',
  phone: '612847395',
  address: {
    fullName: 'Lucas Fernández Vidal',
    street: 'Carrer de la Marina, 142, 2.º 1.ª',
    city: 'Barcelona',
    postalCode: '08013',
    province: 'Barcelona',
    phone: '612847395',
  },
};
