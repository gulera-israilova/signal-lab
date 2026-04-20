import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum ScenarioType {
  CPU_SPIKE = 'cpu_spike',
  MEMORY_LEAK = 'memory_leak',
  SYSTEM_ERROR = 'system_error',
  SLOW_QUERY = 'slow_query',
  HTTP_ERRORS = 'http_errors',
}

export class RunScenarioDto {
  @ApiProperty({ enum: ScenarioType })
  @IsEnum(ScenarioType)
  scenario: ScenarioType;
}
