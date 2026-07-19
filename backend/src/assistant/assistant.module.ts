import { Module } from '@nestjs/common';
import { AssistantController } from './assistant.controller';
import { AssistantService } from './assistant.service';
import { TransactionModule } from '../transaction/transaction.module';
import { UserModule } from '../user/user.module';
import { OpenAiModule } from '../openai/openai.module';

@Module({
  imports: [TransactionModule, UserModule, OpenAiModule],
  controllers: [AssistantController],
  providers: [AssistantService],
})
export class AssistantModule {}
