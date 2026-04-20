import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ScenarioService } from './scenario.service';
import { RunScenarioDto } from './scenario.dto';

@ApiTags('scenarios')
@Controller('api/scenarios')
export class ScenarioController {
  constructor(private readonly scenarioService: ScenarioService) {}

  @ApiOperation({ summary: 'Run a scenario' })
  @Post()
  async run(@Body() dto: RunScenarioDto) {
    return this.scenarioService.run(dto.scenario);
  }

  @ApiOperation({ summary: 'Get run history' })
  @Get()
  async findAll() {
    return this.scenarioService.findAll();
  }
}
