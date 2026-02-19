import { Controller, Get, Query } from "@nestjs/common";
import { ApiTags, ApiQuery, ApiResponse } from "@nestjs/swagger";
import { BenchmarkRunner, type BenchmarkResult } from "./benchmark-runner";
import { typiaValidators } from "../typia-module/validators/typia-validators";
import { ajvValidators } from "../typebox-module/validators/ajv-validators";
import { validUserLogin, invalidUserLogin } from "../shared/test-data/simple.data";
import { validUserProfile, invalidUserProfile } from "../shared/test-data/medium.data";
import { validOrder, invalidOrder } from "../shared/test-data/complex.data";
import { validApiRequest, invalidApiRequest } from "../shared/test-data/very-complex.data";

interface TestScenario {
  complexity: string;
  dataType: "valid" | "invalid";
  data: unknown;
  typiaFn: (data: unknown) => boolean;
  ajvFn: (data: unknown) => boolean;
}

const scenarios: TestScenario[] = [
  { complexity: "Simple", dataType: "valid", data: validUserLogin, typiaFn: typiaValidators.simple.validate, ajvFn: ajvValidators.simple.validate },
  { complexity: "Simple", dataType: "invalid", data: invalidUserLogin, typiaFn: typiaValidators.simple.validate, ajvFn: ajvValidators.simple.validate },
  { complexity: "Medium", dataType: "valid", data: validUserProfile, typiaFn: typiaValidators.medium.validate, ajvFn: ajvValidators.medium.validate },
  { complexity: "Medium", dataType: "invalid", data: invalidUserProfile, typiaFn: typiaValidators.medium.validate, ajvFn: ajvValidators.medium.validate },
  { complexity: "Complex", dataType: "valid", data: validOrder, typiaFn: typiaValidators.complex.validate, ajvFn: ajvValidators.complex.validate },
  { complexity: "Complex", dataType: "invalid", data: invalidOrder, typiaFn: typiaValidators.complex.validate, ajvFn: ajvValidators.complex.validate },
  { complexity: "VeryComplex", dataType: "valid", data: validApiRequest, typiaFn: typiaValidators.veryComplex.validate, ajvFn: ajvValidators.veryComplex.validate },
  { complexity: "VeryComplex", dataType: "invalid", data: invalidApiRequest, typiaFn: typiaValidators.veryComplex.validate, ajvFn: ajvValidators.veryComplex.validate },
];

@ApiTags("Benchmark")
@Controller("benchmark")
export class BenchmarkController {
  @Get("run")
  @ApiQuery({ name: "iterations", required: false, type: Number, description: "Number of measurement iterations (default: 50000)" })
  @ApiQuery({ name: "warmup", required: false, type: Number, description: "Number of warmup iterations (default: 5000)" })
  @ApiResponse({ status: 200, description: "Benchmark results" })
  async runBenchmark(
    @Query("iterations") iterations?: string,
    @Query("warmup") warmup?: string,
  ) {
    const runner = new BenchmarkRunner({
      measureIterations: iterations ? parseInt(iterations, 10) : undefined,
      warmupIterations: warmup ? parseInt(warmup, 10) : undefined,
    });

    const results: BenchmarkResult[] = [];

    for (const s of scenarios) {
      results.push(
        runner.run(
          `Typia ${s.complexity} (${s.dataType})`,
          "typia",
          s.complexity,
          s.dataType,
          s.typiaFn,
          s.data,
        ),
      );
      results.push(
        runner.run(
          `AJV ${s.complexity} (${s.dataType})`,
          "ajv",
          s.complexity,
          s.dataType,
          s.ajvFn,
          s.data,
        ),
      );
    }

    const comparison: Array<{
      complexity: string;
      dataType: string;
      typiaAvgNs: number;
      ajvAvgNs: number;
      ratio: number;
      winner: string;
    }> = [];
    for (let i = 0; i < results.length; i += 2) {
      const typia = results[i];
      const ajv = results[i + 1];
      const ratio = ajv.avgNs / typia.avgNs;
      comparison.push({
        complexity: typia.complexity,
        dataType: typia.dataType,
        typiaAvgNs: typia.avgNs,
        ajvAvgNs: ajv.avgNs,
        ratio: parseFloat(ratio.toFixed(2)),
        winner: typia.avgNs <= ajv.avgNs ? "typia" : "ajv",
      });
    }

    return { results, comparison };
  }
}
