import { tags } from "typia";

/**
 * Level 3: Complex - Order
 * Nested objects (Address, OrderItem[]), union types, multiple format validations
 */
export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
export type PaymentMethod = "credit_card" | "paypal" | "bank_transfer" | "crypto";

export interface Address {
  street: string & tags.MinLength<1> & tags.MaxLength<200>;
  city: string & tags.MinLength<1> & tags.MaxLength<100>;
  state: string & tags.MinLength<1> & tags.MaxLength<100>;
  zipCode: string & tags.Pattern<"^[0-9]{5}(-[0-9]{4})?$">;
  country: string & tags.MinLength<2> & tags.MaxLength<2>;
}

export interface OrderItem {
  productId: string & tags.Format<"uuid">;
  name: string & tags.MinLength<1> & tags.MaxLength<200>;
  quantity: number & tags.Type<"uint32"> & tags.Minimum<1> & tags.Maximum<9999>;
  unitPrice: number & tags.Minimum<0> & tags.ExclusiveMaximum<1000000>;
  discount: number & tags.Minimum<0> & tags.Maximum<100>;
}

export interface Order {
  orderId: string & tags.Format<"uuid">;
  customerId: string & tags.Format<"uuid">;
  status: OrderStatus;
  items: Array<OrderItem> & tags.MinItems<1> & tags.MaxItems<100>;
  shippingAddress: Address;
  billingAddress: Address | null;
  paymentMethod: PaymentMethod;
  totalAmount: number & tags.Minimum<0>;
  currency: string & tags.Pattern<"^[A-Z]{3}$">;
  notes?: string & tags.MaxLength<1000>;
  orderedAt: string & tags.Format<"date-time">;
}
