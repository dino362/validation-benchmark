export interface BenchmarkResult {
  label: string;
  library: "typia" | "ajv";
  complexity: string;
  dataType: "valid" | "invalid";
  iterations: number;
  avgNs: number;
  medianNs: number;
  p95Ns: number;
  p99Ns: number;
  minNs: number;
  maxNs: number;
  opsPerSec: number;
}

export interface BenchmarkConfig {
  warmupIterations: number;
  measureIterations: number;
}

const DEFAULT_CONFIG: BenchmarkConfig = {
  warmupIterations: 5_000,
  measureIterations: 50_000,
};

export class BenchmarkRunner {
  private config: BenchmarkConfig;

  constructor(config?: Partial<BenchmarkConfig>) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  run(
    label: string,
    library: "typia" | "ajv",
    complexity: string,
    dataType: "valid" | "invalid",
    validateFn: (data: unknown) => boolean,
    data: unknown,
  ): BenchmarkResult {
    for (let i = 0; i < this.config.warmupIterations; i++) {
      validateFn(data);
    }

    const timings: number[] = new Array(this.config.measureIterations);

    for (let i = 0; i < this.config.measureIterations; i++) {
      const start = process.hrtime.bigint();
      validateFn(data);
      const end = process.hrtime.bigint();
      timings[i] = Number(end - start);
    }

    timings.sort((a, b) => a - b);

    const sum = timings.reduce((acc, v) => acc + v, 0);
    const avg = sum / timings.length;
    const median = timings[Math.floor(timings.length / 2)];
    const p95 = timings[Math.floor(timings.length * 0.95)];
    const p99 = timings[Math.floor(timings.length * 0.99)];
    const min = timings[0];
    const max = timings[timings.length - 1];
    const opsPerSec = 1_000_000_000 / avg;

    return {
      label,
      library,
      complexity,
      dataType,
      iterations: this.config.measureIterations,
      avgNs: Math.round(avg),
      medianNs: median,
      p95Ns: p95,
      p99Ns: p99,
      minNs: min,
      maxNs: max,
      opsPerSec: Math.round(opsPerSec),
    };
  }
}
