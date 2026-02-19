import type { UserProfile } from "../interfaces/medium.interface";

export const validUserProfile: UserProfile = {
  id: "550e8400-e29b-41d4-a716-446655440000",
  username: "john_doe_123",
  email: "john@example.com",
  role: "admin",
  age: 28,
  tags: ["developer", "typescript", "nestjs"],
  bio: "Full-stack developer with 5 years of experience.",
  createdAt: "2024-01-15T09:30:00.000Z",
};

export const invalidUserProfile = {
  id: "not-a-uuid",
  username: "j",
  email: "invalid",
  role: "superadmin",
  age: 5,
  tags: ["", "a".repeat(25)],
  bio: "x".repeat(501),
  createdAt: "not-a-date",
};
