import * as fs from "fs";
import * as path from "path";
import { NestFactory } from "@nestjs/core";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { AppModule } from "./app.module";
import { TypeboxModule } from "./typebox-module/typebox.module";
import { BenchmarkModule } from "./benchmark/benchmark.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const typiaSwaggerPath = path.join(__dirname, "..", "swagger-typia.json");
  if (fs.existsSync(typiaSwaggerPath)) {
    const typiaDocument = JSON.parse(
      fs.readFileSync(typiaSwaggerPath, "utf-8"),
    );
    SwaggerModule.setup("api/typia", app, typiaDocument);
  } else {
    console.warn(
      "Warning: swagger-typia.json not found. Run `npx @nestia/sdk swagger` first.",
    );
  }

  const typeboxConfig = new DocumentBuilder()
    .setTitle("TypeBox (AJV) Validation API")
    .setDescription(
      "Endpoints validated with AJV + TypeBox schemas.\n\n" +
        "TypeBox defines schemas as TypeScript values that compile to JSON Schema.\n" +
        "AJV pre-compiles these schemas into optimized validation functions at startup.",
    )
    .setVersion("1.0")
    .addServer("http://localhost:3000")
    .build();
  const typeboxDocument = SwaggerModule.createDocument(app, typeboxConfig, {
    include: [TypeboxModule, BenchmarkModule],
  });
  SwaggerModule.setup("api/typebox", app, typeboxDocument);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`\nApplication running on: http://localhost:${port}`);
  console.log(`\nSwagger UI:`);
  console.log(`  Typia:   http://localhost:${port}/api/typia`);
  console.log(`  TypeBox: http://localhost:${port}/api/typebox`);
  console.log(`\nEndpoints:`);
  console.log(`  POST /typia/simple          - Typia UserLogin validation`);
  console.log(`  POST /typia/medium          - Typia UserProfile validation`);
  console.log(`  POST /typia/complex         - Typia Order validation`);
  console.log(`  POST /typia/very-complex    - Typia ApiRequest validation`);
  console.log(`  POST /typebox/simple        - AJV UserLogin validation`);
  console.log(`  POST /typebox/medium        - AJV UserProfile validation`);
  console.log(`  POST /typebox/complex       - AJV Order validation`);
  console.log(`  POST /typebox/very-complex  - AJV ApiRequest validation`);
  console.log(`  GET  /benchmark/run         - Run benchmark via HTTP`);
}
bootstrap();
