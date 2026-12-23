import { Module } from '@nestjs/common';
import { IopaintService } from './iopaint.service.js';

@Module({
  providers: [IopaintService]
})
export class IopaintModule {}
