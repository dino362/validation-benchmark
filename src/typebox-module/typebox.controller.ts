import { Controller, Post, Body, HttpCode, BadRequestException } from "@nestjs/common";
import { ApiTags, ApiBody, ApiResponse } from "@nestjs/swagger";
import { ajvValidators } from "./validators/ajv-validators";
import { UserLoginSchema } from "./schemas/simple.schema";
import { UserProfileSchema } from "./schemas/medium.schema";
import { OrderSchema } from "./schemas/complex.schema";
import { ApiRequestSchema } from "./schemas/very-complex.schema";

@ApiTags("TypeBox (AJV) Validation")
@Controller("typebox")
export class TypeboxController {
  @Post("simple")
  @HttpCode(200)
  @ApiBody({
    description: "UserLogin DTO - email(format) + password(minLength/maxLength)",
    schema: UserLoginSchema,
  })
  @ApiResponse({ status: 200, description: "Validation passed" })
  @ApiResponse({ status: 400, description: "Validation failed" })
  async validateSimple(@Body() body: unknown) {
    if (!ajvValidators.simple.validate(body)) {
      throw new BadRequestException({
        valid: false,
        errors: ajvValidators.simple.errors(),
      });
    }
    return { valid: true, data: body };
  }

  @Post("medium")
  @HttpCode(200)
  @ApiBody({
    description: "UserProfile DTO - uuid, enum, optional, array, pattern, date-time",
    schema: UserProfileSchema as any,
  })
  @ApiResponse({ status: 200, description: "Validation passed" })
  @ApiResponse({ status: 400, description: "Validation failed" })
  async validateMedium(@Body() body: unknown) {
    if (!ajvValidators.medium.validate(body)) {
      throw new BadRequestException({
        valid: false,
        errors: ajvValidators.medium.errors(),
      });
    }
    return { valid: true, data: body };
  }

  @Post("complex")
  @HttpCode(200)
  @ApiBody({
    description: "Order DTO - nested objects(Address, OrderItem[]), union, multi-format",
    schema: OrderSchema as any,
  })
  @ApiResponse({ status: 200, description: "Validation passed" })
  @ApiResponse({ status: 400, description: "Validation failed" })
  async validateComplex(@Body() body: unknown) {
    if (!ajvValidators.complex.validate(body)) {
      throw new BadRequestException({
        valid: false,
        errors: ajvValidators.complex.errors(),
      });
    }
    return { valid: true, data: body };
  }

  @Post("very-complex")
  @HttpCode(200)
  @ApiBody({
    description: "ApiRequest DTO - recursive types, Record, deep nesting(4+ depth), URI/geo",
    schema: ApiRequestSchema as any,
  })
  @ApiResponse({ status: 200, description: "Validation passed" })
  @ApiResponse({ status: 400, description: "Validation failed" })
  async validateVeryComplex(@Body() body: unknown) {
    if (!ajvValidators.veryComplex.validate(body)) {
      throw new BadRequestException({
        valid: false,
        errors: ajvValidators.veryComplex.errors(),
      });
    }
    return { valid: true, data: body };
  }
}
