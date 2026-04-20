import { Injectable } from '@nestjs/common';
import * as Sentry from '@sentry/node';
import { MetricsService } from '../metrics/metrics.service';
import { AppLogger } from '../logger/logger.service';
import { PrismaService } from '../prisma/prisma.service';
import { ScenarioType } from './scenario.dto';

@Injectable()
export class ScenarioService {
  constructor(
    private readonly metrics: MetricsService,
    private readonly logger: AppLogger,
    private readonly prisma: PrismaService,
  ) {}

  async run(scenario: ScenarioType) {
    const start = Date.now();
    this.metrics.activeScenarios.inc();
    this.logger.log(`Starting scenario: ${scenario}`, 'ScenarioService', scenario);

    let status = 'success';
    let error: string | undefined;

    try {
      await this.execute(scenario);
    } catch (err) {
      status = 'error';
      error = err.message;
      this.logger.error(`Scenario ${scenario} failed: ${err.message}`, err.stack, 'ScenarioService', scenario);
      Sentry.captureException(err);
    } finally {
      const durationMs = Date.now() - start;
      const durationSec = durationMs / 1000;

      this.metrics.scenarioRunsTotal.inc({ scenario, status });
      this.metrics.scenarioDuration.observe({ scenario }, durationSec);
      this.metrics.activeScenarios.dec();

      await this.prisma.scenarioRun.create({
        data: { scenario, status, durationMs, error },
      });

      this.logger.log(
        `Scenario ${scenario} finished: status=${status}, duration=${durationMs}ms`,
        'ScenarioService',
        scenario,
      );
    }

    return { scenario, status, error };
  }

  async findAll() {
    return this.prisma.scenarioRun.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  private async execute(scenario: ScenarioType) {
    switch (scenario) {
      case ScenarioType.CPU_SPIKE:
        return this.runCpuSpike();
      case ScenarioType.MEMORY_LEAK:
        return this.runMemoryLeak();
      case ScenarioType.SYSTEM_ERROR:
        return this.runSystemError();
      case ScenarioType.SLOW_QUERY:
        return this.runSlowQuery();
      case ScenarioType.HTTP_ERRORS:
        return this.runHttpErrors();
    }
  }

  private async runCpuSpike() {
    this.logger.log('Running cpu_spike: heavy computation for 2s', 'ScenarioService');
    const end = Date.now() + 2000;
    while (Date.now() < end) {
      Math.sqrt(Math.random() * 1e10);
    }
  }

  private async runMemoryLeak() {
    this.logger.log('Running memory_leak: allocating large arrays', 'ScenarioService');
    const arrays = [];
    for (let i = 0; i < 100; i++) {
      arrays.push(new Array(10000).fill(Math.random()));
    }
    await this.sleep(500);
    arrays.length = 0;
  }

  private async runSystemError() {
    this.logger.warn('Running system_error: intentional error for Sentry', 'ScenarioService');
    throw new Error('Intentional system error from Signal Lab scenario');
  }

  private async runSlowQuery() {
    this.logger.log('Running slow_query: simulating slow DB operation', 'ScenarioService');
    await this.sleep(3000);
    await this.prisma.$executeRaw`SELECT pg_sleep(0.1)`;
  }

  private async runHttpErrors() {
    this.logger.warn('Running http_errors: simulating 4xx/5xx responses', 'ScenarioService');
    const codes = [400, 401, 403, 404, 500, 503];
    for (const code of codes) {
      this.logger.warn(`Simulated HTTP ${code}`, 'ScenarioService');
      this.metrics.scenarioRunsTotal.inc({ scenario: `http_${code}`, status: 'error' });
      await this.sleep(100);
    }
  }

  private sleep(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
