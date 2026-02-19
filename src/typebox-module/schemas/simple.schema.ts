import { Type, type Static } from "@sinclair/typebox";

export const UserLoginSchema = Type.Object({
  email: Type.String({ format: "email" }),
  password: Type.String({ minLength: 8, maxLength: 64 }),
});

export type UserLoginDto = Static<typeof UserLoginSchema>;
