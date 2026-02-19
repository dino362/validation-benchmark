import Table = require("cli-table3");
import chalk = require("chalk");
import type { BenchmarkResult } from "./benchmark-runner";

function formatNs(ns: number): string {
  if (ns >= 1_000_000) {
    return `${(ns / 1_000_000).toFixed(2)} ms`;
  }
  if (ns >= 1_000) {
    return `${(ns / 1_000).toFixed(2)} μs`;
  }
  return `${ns} ns`;
}

function formatOps(ops: number): string {
  if (ops >= 1_000_000) {
    return `${(ops / 1_000_000).toFixed(2)}M`;
  }
  if (ops >= 1_000) {
    return `${(ops / 1_000).toFixed(2)}K`;
  }
  return `${ops}`;
}

export class BenchmarkReporter {
  printDetailedTable(results: BenchmarkResult[]): void {
    const table = new Table({
      head: [
        chalk.cyan("Scenario"),
        chalk.cyan("Library"),
        chalk.cyan("Avg"),
        chalk.cyan("Median"),
        chalk.cyan("P95"),
        chalk.cyan("P99"),
        chalk.cyan("Min"),
        chalk.cyan("Max"),
        chalk.cyan("Ops/sec"),
      ],
      colWidths: [30, 8, 12, 12, 12, 12, 12, 12, 12],
    });

    for (const r of results) {
      table.push([
        `${r.complexity} (${r.dataType})`,
        r.library === "typia" ? chalk.green(r.library) : chalk.yellow(r.library),
        formatNs(r.avgNs),
        formatNs(r.medianNs),
        formatNs(r.p95Ns),
        formatNs(r.p99Ns),
        formatNs(r.minNs),
        formatNs(r.maxNs),
        formatOps(r.opsPerSec),
      ]);
    }

    console.log("\n" + chalk.bold.white("=== Detailed Benchmark Results ==="));
    console.log(`Iterations: ${results[0]?.iterations.toLocaleString()}\n`);
    console.log(table.toString());
  }

  printComparisonTable(results: BenchmarkResult[]): void {
    const table = new Table({
      head: [
        chalk.cyan("Complexity"),
        chalk.cyan("Data"),
        chalk.green("Typia (avg)"),
        chalk.yellow("AJV (avg)"),
        chalk.cyan("Ratio"),
        chalk.cyan("Winner"),
      ],
      colWidths: [15, 10, 15, 15, 12, 10],
    });

    const grouped = this.groupByScenario(results);

    for (const [key, pair] of grouped) {
      const [complexity, dataType] = key.split("|");
      const typia = pair.find((r) => r.library === "typia");
      const ajv = pair.find((r) => r.library === "ajv");

      if (!typia || !ajv) continue;

      const ratio = ajv.avgNs / typia.avgNs;
      const winner = typia.avgNs <= ajv.avgNs ? "Typia" : "AJV";
      const ratioStr =
        winner === "Typia"
          ? chalk.green(`${ratio.toFixed(2)}x`)
          : chalk.yellow(`${(1 / ratio).toFixed(2)}x`);

      table.push([
        complexity,
        dataType,
        formatNs(typia.avgNs),
        formatNs(ajv.avgNs),
        ratioStr,
        winner === "Typia" ? chalk.green(winner) : chalk.yellow(winner),
      ]);
    }

    console.log("\n" + chalk.bold.white("=== Comparison Summary ===\n"));
    console.log(table.toString());
  }

  private groupByScenario(
    results: BenchmarkResult[],
  ): Map<string, BenchmarkResult[]> {
    const map = new Map<string, BenchmarkResult[]>();
    for (const r of results) {
      const key = `${r.complexity}|${r.dataType}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(r);
    }
    return map;
  }
}
