import { tags } from "typia";

/**
 * Level 4: Very Complex - ApiRequest
 * Recursive types (FilterGroup), Record, deep nesting (4+ depth), URI/geo validation
 */
export type FilterOperator = "eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "in" | "like";
export type LogicalOperator = "AND" | "OR";
export type SortDirection = "asc" | "desc";
export type RequestPriority = "low" | "normal" | "high" | "critical";

export interface GeoLocation {
  latitude: number & tags.Minimum<-90> & tags.Maximum<90>;
  longitude: number & tags.Minimum<-180> & tags.Maximum<180>;
  altitude?: number & tags.Minimum<-500> & tags.Maximum<100000>;
}

export interface FilterCondition {
  field: string & tags.MinLength<1> & tags.MaxLength<100>;
  operator: FilterOperator;
  value: string | number | boolean | Array<string | number>;
}

export interface FilterGroup {
  logic: LogicalOperator;
  conditions: Array<FilterCondition>;
  groups?: Array<FilterGroup>;
}

export interface SortField {
  field: string & tags.MinLength<1> & tags.MaxLength<100>;
  direction: SortDirection;
}

export interface Pagination {
  page: number & tags.Type<"uint32"> & tags.Minimum<1> & tags.Maximum<10000>;
  pageSize: number & tags.Type<"uint32"> & tags.Minimum<1> & tags.Maximum<200>;
}

export interface RequestMetadata {
  requestId: string & tags.Format<"uuid">;
  timestamp: string & tags.Format<"date-time">;
  clientVersion: string & tags.Pattern<"^\\d+\\.\\d+\\.\\d+$">;
  locale: string & tags.Pattern<"^[a-z]{2}(-[A-Z]{2})?$">;
  timezone: string & tags.MinLength<1> & tags.MaxLength<50>;
}

export interface CallbackConfig {
  url: string & tags.Format<"uri">;
  method: "GET" | "POST" | "PUT";
  headers: Record<string, string>;
  retryCount: number & tags.Type<"uint32"> & tags.Minimum<0> & tags.Maximum<5>;
}

export interface ApiRequest {
  metadata: RequestMetadata;
  resource: string & tags.Pattern<"^[a-z][a-z0-9_]*(/[a-z][a-z0-9_]*)*$">;
  action: "read" | "create" | "update" | "delete" | "batch";
  priority: RequestPriority;

  filters?: FilterGroup;
  sort?: Array<SortField> & tags.MinItems<1> & tags.MaxItems<5>;
  pagination?: Pagination;

  payload?: Record<string, unknown>;
  includes?: Array<string & tags.MinLength<1> & tags.MaxLength<100>> & tags.MinItems<1> & tags.MaxItems<20>;

  location?: GeoLocation;
  callback?: CallbackConfig;

  dryRun: boolean;
  idempotencyKey?: string & tags.Format<"uuid">;
  tags?: Record<string, string>;
}
