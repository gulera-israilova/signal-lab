import { Module } from '@nestjs/common';
import { ScenarioModule } from './scenario/scenario.module';
import { MetricsModule } from './metrics/metrics.module';
import { LoggerModule } from './logger/logger.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [LoggerModule, PrismaModule, MetricsModule, ScenarioModule],
})
export class AppModule {}
