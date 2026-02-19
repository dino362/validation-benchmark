import type { UserLogin } from "../interfaces/simple.interface";

export const validUserLogin: UserLogin = {
  email: "john.doe@example.com",
  password: "SecureP@ss123",
};

export const invalidUserLogin = {
  email: "not-an-email",
  password: "short",
};
