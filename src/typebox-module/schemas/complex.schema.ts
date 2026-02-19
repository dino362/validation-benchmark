import { Type, type Static } from "@sinclair/typebox";

const OrderStatusSchema = Type.Union([
  Type.Literal("pending"),
  Type.Literal("confirmed"),
  Type.Literal("shipped"),
  Type.Literal("delivered"),
  Type.Literal("cancelled"),
]);

const PaymentMethodSchema = Type.Union([
  Type.Literal("credit_card"),
  Type.Literal("paypal"),
  Type.Literal("bank_transfer"),
  Type.Literal("crypto"),
]);

const AddressSchema = Type.Object({
  street: Type.String({ minLength: 1, maxLength: 200 }),
  city: Type.String({ minLength: 1, maxLength: 100 }),
  state: Type.String({ minLength: 1, maxLength: 100 }),
  zipCode: Type.String({ pattern: "^[0-9]{5}(-[0-9]{4})?$" }),
  country: Type.String({ minLength: 2, maxLength: 2 }),
});

const OrderItemSchema = Type.Object({
  productId: Type.String({ format: "uuid" }),
  name: Type.String({ minLength: 1, maxLength: 200 }),
  quantity: Type.Integer({ minimum: 1, maximum: 9999 }),
  unitPrice: Type.Number({ minimum: 0, exclusiveMaximum: 1000000 }),
  discount: Type.Number({ minimum: 0, maximum: 100 }),
});

export const OrderSchema = Type.Object({
  orderId: Type.String({ format: "uuid" }),
  customerId: Type.String({ format: "uuid" }),
  status: OrderStatusSchema,
  items: Type.Array(OrderItemSchema, { minItems: 1, maxItems: 100 }),
  shippingAddress: AddressSchema,
  billingAddress: Type.Union([AddressSchema, Type.Null()]),
  paymentMethod: PaymentMethodSchema,
  totalAmount: Type.Number({ minimum: 0 }),
  currency: Type.String({ pattern: "^[A-Z]{3}$" }),
  notes: Type.Optional(Type.String({ maxLength: 1000 })),
  orderedAt: Type.String({ format: "date-time" }),
});

export type OrderDto = Static<typeof OrderSchema>;
