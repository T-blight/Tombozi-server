import { Module } from '@nestjs/common';
import { OcrService } from './ocr.service.js';
import { OcrController } from './ocr.controller.js';
import { TesseractAdapter } from './adapters/tesseract.adapter.js';

@Module({
  controllers: [OcrController],
  providers: [
    OcrService,
    {
      provide: 'OCR_PROVIDER',
      useClass: TesseractAdapter,
    },
  ],
  exports: [OcrService],
})
export class OcrModule {}