import { Type, type Static } from "@sinclair/typebox";

const UserRoleSchema = Type.Union([
  Type.Literal("admin"),
  Type.Literal("user"),
  Type.Literal("moderator"),
  Type.Literal("guest"),
]);

export const UserProfileSchema = Type.Object({
  id: Type.String({ format: "uuid" }),
  username: Type.String({
    minLength: 3,
    maxLength: 30,
    pattern: "^[a-zA-Z0-9_]+$",
  }),
  email: Type.String({ format: "email" }),
  role: UserRoleSchema,
  age: Type.Union([
    Type.Integer({ minimum: 13, maximum: 150 }),
    Type.Null(),
  ]),
  tags: Type.Array(Type.String({ minLength: 1, maxLength: 20 }), {
    minItems: 0,
    maxItems: 10,
  }),
  bio: Type.Optional(Type.String({ maxLength: 500 })),
  createdAt: Type.String({ format: "date-time" }),
});

export type UserProfileDto = Static<typeof UserProfileSchema>;
