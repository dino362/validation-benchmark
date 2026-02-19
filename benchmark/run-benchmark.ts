import { BenchmarkRunner, type BenchmarkResult } from "../src/benchmark/benchmark-runner";
import { BenchmarkReporter } from "../src/benchmark/benchmark-reporter";
import { typiaValidators } from "../src/typia-module/validators/typia-validators";
import { ajvValidators } from "../src/typebox-module/validators/ajv-validators";
import { validUserLogin, invalidUserLogin } from "../src/shared/test-data/simple.data";
import { validUserProfile, invalidUserProfile } from "../src/shared/test-data/medium.data";
import { validOrder, invalidOrder } from "../src/shared/test-data/complex.data";
import { validApiRequest, invalidApiRequest } from "../src/shared/test-data/very-complex.data";
import chalk = require("chalk");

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

function main() {
  console.log(chalk.bold.cyan("\n╔══════════════════════════════════════════════════════╗"));
  console.log(chalk.bold.cyan("║  Typia (Nestia) vs AJV (TypeBox) Validation Benchmark ║"));
  console.log(chalk.bold.cyan("╚══════════════════════════════════════════════════════╝\n"));
  console.log(chalk.bold.white("Sanity Check:"));
  const checks = [
    { name: "Typia Simple (valid)", result: typiaValidators.simple.validate(validUserLogin), expected: true },
    { name: "Typia Simple (invalid)", result: typiaValidators.simple.validate(invalidUserLogin), expected: false },
    { name: "AJV Simple (valid)", result: ajvValidators.simple.validate(validUserLogin), expected: true },
    { name: "AJV Simple (invalid)", result: ajvValidators.simple.validate(invalidUserLogin), expected: false },
    { name: "Typia VeryComplex (valid)", result: typiaValidators.veryComplex.validate(validApiRequest), expected: true },
    { name: "Typia VeryComplex (invalid)", result: typiaValidators.veryComplex.validate(invalidApiRequest), expected: false },
    { name: "AJV VeryComplex (valid)", result: ajvValidators.veryComplex.validate(validApiRequest), expected: true },
    { name: "AJV VeryComplex (invalid)", result: ajvValidators.veryComplex.validate(invalidApiRequest), expected: false },
  ];

  let allPassed = true;
  for (const check of checks) {
    const pass = check.result === check.expected;
    if (!pass) allPassed = false;
    console.log(
      `  ${pass ? chalk.green("✓") : chalk.red("✗")} ${check.name}: ${check.result} (expected: ${check.expected})`,
    );
  }

  if (!allPassed) {
    console.log(chalk.red("\nSanity check failed! Fix validators before benchmarking.\n"));
    process.exit(1);
  }

  console.log(chalk.green("\nAll sanity checks passed!\n"));

  const runner = new BenchmarkRunner();
  const reporter = new BenchmarkReporter();
  const results: BenchmarkResult[] = [];

  for (const s of scenarios) {
    const label = `${s.complexity} (${s.dataType})`;
    process.stdout.write(`  Running ${label}...`);

    results.push(
      runner.run(`Typia ${label}`, "typia", s.complexity, s.dataType, s.typiaFn, s.data),
    );
    results.push(
      runner.run(`AJV ${label}`, "ajv", s.complexity, s.dataType, s.ajvFn, s.data),
    );

    console.log(chalk.green(" done"));
  }

  reporter.printDetailedTable(results);
  reporter.printComparisonTable(results);

  console.log(chalk.dim("\nNote: Lower avg = faster. Ratio > 1 means Typia is faster by that factor.\n"));
}

main();
