import { tags } from "typia";

/**
 * Level 1: Simple - UserLogin
 * Basic 2-field DTO with email format and password length constraints
 */
export interface UserLogin {
  email: string & tags.Format<"email">;
  password: string & tags.MinLength<8> & tags.MaxLength<64>;
}
