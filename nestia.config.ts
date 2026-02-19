import type { INestiaConfig } from "@nestia/sdk";

const config: INestiaConfig = {
  input: "src/typia-module/**/*.controller.ts",
  swagger: {
    output: "dist/swagger-typia.json",
    beautify: true,
    info: {
      title: "Typia (Nestia) Validation API",
      description:
        "Endpoints validated with Typia compile-time generated validators.\n\n" +
        "Typia transforms TypeScript interfaces into optimized validation code at compile time via ts-patch.\n" +
        "Request bodies are validated using @TypedBody() from @nestia/core.",
      version: "1.0",
    },
    servers: [{ url: "http://localhost:3000" }],
  },
};
export default config;
