import Ajv from "ajv";
import addFormats from "ajv-formats";
import type { ValidateFunction } from "ajv";
import { UserLoginSchema } from "../schemas/simple.schema";
import { UserProfileSchema } from "../schemas/medium.schema";
import { OrderSchema } from "../schemas/complex.schema";
import { ApiRequestSchema } from "../schemas/very-complex.schema";

const ajv = new Ajv({ allErrors: false, strict: false });
addFormats(ajv);

const simpleValidator: ValidateFunction = ajv.compile(UserLoginSchema);
const mediumValidator: ValidateFunction = ajv.compile(UserProfileSchema);
const complexValidator: ValidateFunction = ajv.compile(OrderSchema);
const veryComplexValidator: ValidateFunction = ajv.compile(ApiRequestSchema);

export const ajvValidators = {
  simple: {
    validate: (data: unknown): boolean => simpleValidator(data) as boolean,
    errors: () => simpleValidator.errors,
  },
  medium: {
    validate: (data: unknown): boolean => mediumValidator(data) as boolean,
    errors: () => mediumValidator.errors,
  },
  complex: {
    validate: (data: unknown): boolean => complexValidator(data) as boolean,
    errors: () => complexValidator.errors,
  },
  veryComplex: {
    validate: (data: unknown): boolean =>
      veryComplexValidator(data) as boolean,
    errors: () => veryComplexValidator.errors,
  },
};
