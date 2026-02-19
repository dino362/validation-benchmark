import typia from "typia";
import type { UserLogin } from "../../shared/interfaces/simple.interface";
import type { UserProfile } from "../../shared/interfaces/medium.interface";
import type { Order } from "../../shared/interfaces/complex.interface";
import type { ApiRequest } from "../../shared/interfaces/very-complex.interface";

export const typiaValidators = {
  simple: {
    validate: (data: unknown): boolean => typia.is<UserLogin>(data),
    assert: (data: unknown): UserLogin => typia.assert<UserLogin>(data),
  },
  medium: {
    validate: (data: unknown): boolean => typia.is<UserProfile>(data),
    assert: (data: unknown): UserProfile => typia.assert<UserProfile>(data),
  },
  complex: {
    validate: (data: unknown): boolean => typia.is<Order>(data),
    assert: (data: unknown): Order => typia.assert<Order>(data),
  },
  veryComplex: {
    validate: (data: unknown): boolean => typia.is<ApiRequest>(data),
    assert: (data: unknown): ApiRequest => typia.assert<ApiRequest>(data),
  },
};
