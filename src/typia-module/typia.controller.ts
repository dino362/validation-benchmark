import { Controller } from "@nestjs/common";
import { TypedBody, TypedRoute } from "@nestia/core";
import type { UserLogin } from "../shared/interfaces/simple.interface";
import type { UserProfile } from "../shared/interfaces/medium.interface";
import type { Order } from "../shared/interfaces/complex.interface";
import type { ApiRequest } from "../shared/interfaces/very-complex.interface";

@Controller("typia")
export class TypiaController {
  /**
   * Validate simple UserLogin DTO
   */
  @TypedRoute.Post("simple")
  async validateSimple(@TypedBody() body: UserLogin) {
    return { valid: true, data: body };
  }

  /**
   * Validate medium UserProfile DTO
   */
  @TypedRoute.Post("medium")
  async validateMedium(@TypedBody() body: UserProfile) {
    return { valid: true, data: body };
  }

  /**
   * Validate complex Order DTO
   */
  @TypedRoute.Post("complex")
  async validateComplex(@TypedBody() body: Order) {
    return { valid: true, data: body };
  }

  /**
   * Validate very complex ApiRequest DTO
   */
  @TypedRoute.Post("very-complex")
  async validateVeryComplex(@TypedBody() body: ApiRequest) {
    return { valid: true, data: body };
  }
}
