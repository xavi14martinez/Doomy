/** Delivery information captured when an order is placed or a profile is saved. */
export interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  postalCode: string;
  province: string;
  phone: string;
}
