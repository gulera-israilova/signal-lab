import { Injectable } from '@nestjs/common';
import * as client from 'prom-client';

@Injectable()
export class MetricsService {
  private readonly registry: client.Registry;

  readonly scenarioRunsTotal: client.Counter<string>;
  readonly scenarioDuration: client.Histogram<string>;
  readonly activeScenarios: client.Gauge<string>;

  constructor() {
    this.registry = new client.Registry();
    client.collectDefaultMetrics({ register: this.registry });

    this.scenarioRunsTotal = new client.Counter({
      name: 'scenario_runs_total',
      help: 'Total number of scenario runs',
      labelNames: ['scenario', 'status'],
      registers: [this.registry],
    });

    this.scenarioDuration = new client.Histogram({
      name: 'scenario_duration_seconds',
      help: 'Duration of scenario execution in seconds',
      labelNames: ['scenario'],
      buckets: [0.01, 0.05, 0.1, 0.5, 1, 2, 5],
      registers: [this.registry],
    });

    this.activeScenarios = new client.Gauge({
      name: 'active_scenarios',
      help: 'Number of currently running scenarios',
      registers: [this.registry],
    });
  }

  async getMetrics(): Promise<string> {
    return this.registry.metrics();
  }

  getContentType(): string {
    return this.registry.contentType;
  }
}
