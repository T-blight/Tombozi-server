import { Module } from '@nestjs/common';
import { TranslationService } from './translation.service.js';
import { TranslationController } from './translation.controller.js';

@Module({
  controllers: [TranslationController],
  providers: [TranslationService],
})
export class TranslationModule {}
