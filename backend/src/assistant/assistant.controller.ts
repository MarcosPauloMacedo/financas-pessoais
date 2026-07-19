import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AssistantQueryDto } from './dto/assistant-query.dto';
import { AssistantService } from './assistant.service';

@Controller('assistant')
@UseGuards(JwtAuthGuard)
export class AssistantController {
  constructor(private readonly assistantService: AssistantService) {}

  @Post('query')
  async ask(@Request() request: any, @Body() dto: AssistantQueryDto) {
    return this.assistantService.handleQuery(request.user.userId, dto);
  }
}
