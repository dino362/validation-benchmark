import { Module } from "@nestjs/common";
import { TypiaModule } from "./typia-module/typia.module";
import { TypeboxModule } from "./typebox-module/typebox.module";
import { BenchmarkModule } from "./benchmark/benchmark.module";

@Module({
  imports: [TypiaModule, TypeboxModule, BenchmarkModule],
})
export class AppModule {}
