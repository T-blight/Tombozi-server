import { Inject, Injectable } from '@nestjs/common';
import type { OcrProvider } from './interfaces/ocr-provider.interface.js';

@Injectable()
export class OcrService {
  constructor(
    @Inject('OCR_PROVIDER')
    private readonly provider: OcrProvider,
  ) {}

  async recognize(image: Buffer) {
    return this.provider.recognize(image);
  }
}
