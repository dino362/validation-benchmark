import type { Order } from "../interfaces/complex.interface";

export const validOrder: Order = {
  orderId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  customerId: "c1d2e3f4-a5b6-7890-cdef-123456789abc",
  status: "confirmed",
  items: [
    {
      productId: "p1234567-89ab-cdef-0123-456789abcdef",
      name: "TypeScript Handbook",
      quantity: 2,
      unitPrice: 39.99,
      discount: 10,
    },
    {
      productId: "p2345678-9abc-def0-1234-56789abcdef0",
      name: "NestJS Sticker Pack",
      quantity: 5,
      unitPrice: 4.99,
      discount: 0,
    },
  ],
  shippingAddress: {
    street: "123 Main St",
    city: "San Francisco",
    state: "CA",
    zipCode: "94105",
    country: "US",
  },
  billingAddress: null,
  paymentMethod: "credit_card",
  totalAmount: 96.93,
  currency: "USD",
  notes: "Please leave at front door",
  orderedAt: "2024-03-20T14:30:00.000Z",
};

export const invalidOrder = {
  orderId: "not-uuid",
  customerId: 12345,
  status: "unknown_status",
  items: [],
  shippingAddress: {
    street: "",
    city: "",
    state: "",
    zipCode: "ABC",
    country: "USA",
  },
  billingAddress: "not-an-address",
  paymentMethod: "bitcoin",
  totalAmount: -50,
  currency: "usd",
  notes: "x".repeat(1001),
  orderedAt: "invalid-date",
};
