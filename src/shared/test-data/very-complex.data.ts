import type { ApiRequest } from "../interfaces/very-complex.interface";

export const validApiRequest: ApiRequest = {
  metadata: {
    requestId: "a1b2c3d4-e5f6-4890-abcd-ef1234567890",
    timestamp: "2024-06-15T10:30:00.000Z",
    clientVersion: "2.1.0",
    locale: "en-US",
    timezone: "America/New_York",
  },
  resource: "users/profiles",
  action: "read",
  priority: "normal",
  filters: {
    logic: "AND",
    conditions: [
      { field: "status", operator: "eq", value: "active" },
      { field: "age", operator: "gte", value: 18 },
    ],
    groups: [
      {
        logic: "OR",
        conditions: [
          { field: "role", operator: "in", value: ["admin", "moderator"] },
          { field: "verified", operator: "eq", value: true },
        ],
      },
    ],
  },
  sort: [
    { field: "createdAt", direction: "desc" },
    { field: "username", direction: "asc" },
  ],
  pagination: {
    page: 1,
    pageSize: 20,
  },
  payload: {
    expand: true,
    fields: ["id", "username", "email"],
  },
  includes: ["posts", "comments", "followers"],
  location: {
    latitude: 37.7749,
    longitude: -122.4194,
    altitude: 10,
  },
  callback: {
    url: "https://api.example.com/webhooks/result",
    method: "POST",
    headers: {
      Authorization: "Bearer token123",
      "Content-Type": "application/json",
    },
    retryCount: 3,
  },
  dryRun: false,
  idempotencyKey: "b2c3d4e5-f6a7-4901-bcde-f12345678901",
  tags: {
    source: "web-app",
    version: "v2",
  },
};

export const invalidApiRequest = {
  metadata: {
    requestId: "not-a-uuid",
    timestamp: "invalid-date",
    clientVersion: "v2.1",
    locale: "english",
    timezone: "",
  },
  resource: "123Invalid",
  action: "destroy",
  priority: "urgent",
  filters: {
    logic: "XOR",
    conditions: [
      { field: "", operator: "between", value: null },
    ],
    groups: [
      {
        logic: 123,
        conditions: "not-an-array",
      },
    ],
  },
  sort: [],
  pagination: {
    page: 0,
    pageSize: 500,
  },
  includes: [],
  location: {
    latitude: 200,
    longitude: -300,
    altitude: -1000,
  },
  callback: {
    url: "not-a-url",
    method: "DELETE",
    headers: null,
    retryCount: 10,
  },
  dryRun: "yes",
  idempotencyKey: "not-uuid",
  tags: { key: 123 },
};
