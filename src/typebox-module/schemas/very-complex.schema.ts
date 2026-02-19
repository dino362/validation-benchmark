import { Type, type Static, type TObject, type TSchema } from "@sinclair/typebox";

const FilterOperatorSchema = Type.Union([
  Type.Literal("eq"),
  Type.Literal("ne"),
  Type.Literal("gt"),
  Type.Literal("gte"),
  Type.Literal("lt"),
  Type.Literal("lte"),
  Type.Literal("in"),
  Type.Literal("like"),
]);

const LogicalOperatorSchema = Type.Union([
  Type.Literal("AND"),
  Type.Literal("OR"),
]);

const SortDirectionSchema = Type.Union([
  Type.Literal("asc"),
  Type.Literal("desc"),
]);

const RequestPrioritySchema = Type.Union([
  Type.Literal("low"),
  Type.Literal("normal"),
  Type.Literal("high"),
  Type.Literal("critical"),
]);

const GeoLocationSchema = Type.Object({
  latitude: Type.Number({ minimum: -90, maximum: 90 }),
  longitude: Type.Number({ minimum: -180, maximum: 180 }),
  altitude: Type.Optional(Type.Number({ minimum: -500, maximum: 100000 })),
});

const FilterConditionSchema = Type.Object({
  field: Type.String({ minLength: 1, maxLength: 100 }),
  operator: FilterOperatorSchema,
  value: Type.Union([
    Type.String(),
    Type.Number(),
    Type.Boolean(),
    Type.Array(Type.Union([Type.String(), Type.Number()])),
  ]),
});

const FilterGroupSchema = Type.Recursive(
  (Self) =>
    Type.Object({
      logic: LogicalOperatorSchema,
      conditions: Type.Array(FilterConditionSchema),
      groups: Type.Optional(Type.Array(Self)),
    }),
  { $id: "FilterGroup" },
);

const SortFieldSchema = Type.Object({
  field: Type.String({ minLength: 1, maxLength: 100 }),
  direction: SortDirectionSchema,
});

const PaginationSchema = Type.Object({
  page: Type.Integer({ minimum: 1, maximum: 10000 }),
  pageSize: Type.Integer({ minimum: 1, maximum: 200 }),
});

const RequestMetadataSchema = Type.Object({
  requestId: Type.String({ format: "uuid" }),
  timestamp: Type.String({ format: "date-time" }),
  clientVersion: Type.String({ pattern: "^\\d+\\.\\d+\\.\\d+$" }),
  locale: Type.String({ pattern: "^[a-z]{2}(-[A-Z]{2})?$" }),
  timezone: Type.String({ minLength: 1, maxLength: 50 }),
});

const CallbackConfigSchema = Type.Object({
  url: Type.String({ format: "uri" }),
  method: Type.Union([
    Type.Literal("GET"),
    Type.Literal("POST"),
    Type.Literal("PUT"),
  ]),
  headers: Type.Record(Type.String(), Type.String()),
  retryCount: Type.Integer({ minimum: 0, maximum: 5 }),
});

export const ApiRequestSchema = Type.Object({
  metadata: RequestMetadataSchema,
  resource: Type.String({ pattern: "^[a-z][a-z0-9_]*(/[a-z][a-z0-9_]*)*$" }),
  action: Type.Union([
    Type.Literal("read"),
    Type.Literal("create"),
    Type.Literal("update"),
    Type.Literal("delete"),
    Type.Literal("batch"),
  ]),
  priority: RequestPrioritySchema,

  filters: Type.Optional(FilterGroupSchema),
  sort: Type.Optional(
    Type.Array(SortFieldSchema, { minItems: 1, maxItems: 5 }),
  ),
  pagination: Type.Optional(PaginationSchema),

  payload: Type.Optional(Type.Record(Type.String(), Type.Unknown())),
  includes: Type.Optional(
    Type.Array(Type.String({ minLength: 1, maxLength: 100 }), {
      minItems: 1,
      maxItems: 20,
    }),
  ),

  location: Type.Optional(GeoLocationSchema),
  callback: Type.Optional(CallbackConfigSchema),

  dryRun: Type.Boolean(),
  idempotencyKey: Type.Optional(Type.String({ format: "uuid" })),
  tags: Type.Optional(Type.Record(Type.String(), Type.String())),
});

export type ApiRequestDto = Static<typeof ApiRequestSchema>;
