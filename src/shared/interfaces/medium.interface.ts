import { tags } from "typia";

/**
 * Level 2: Medium - UserProfile
 * 8 fields with uuid, enum, optional, array, pattern, date-time
 */
export type UserRole = "admin" | "user" | "moderator" | "guest";

export interface UserProfile {
  id: string & tags.Format<"uuid">;
  username: string & tags.MinLength<3> & tags.MaxLength<30> & tags.Pattern<"^[a-zA-Z0-9_]+$">;
  email: string & tags.Format<"email">;
  role: UserRole;
  age: (number & tags.Type<"uint32"> & tags.Minimum<13> & tags.Maximum<150>) | null;
  tags: Array<string & tags.MinLength<1> & tags.MaxLength<20>> & tags.MinItems<0> & tags.MaxItems<10>;
  bio?: string & tags.MaxLength<500>;
  createdAt: string & tags.Format<"date-time">;
}
