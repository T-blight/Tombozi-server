import { Injectable } from '@nestjs/common';
import { createWorker } from 'tesseract.js';

import type { OcrProvider } from '../interfaces/ocr-provider.interface.ts';
import type { OcrResult } from '../interfaces/ocr-result.interface.ts';

@Injectable()
export class TesseractAdapter implements OcrProvider {
  async recognize(image: Buffer): Promise<OcrResult> {
    const worker = await createWorker('vie+eng');

    try {
      const { data } = await worker.recognize(
        image,
        {},
        { blocks: true },
      );

      const lines = (data.blocks ?? []).flatMap(
        block => block.paragraphs.flatMap(
          paragraph => paragraph.lines,
        ),
      );

      return {
        text: data.text,
        regions: lines.map(line => ({
          text: line.text.trim(),
          confidence: line.confidence,
          boundingBox: {
            x: line.bbox.x0,
            y: line.bbox.y0,
            width: line.bbox.x1 - line.bbox.x0,
            height: line.bbox.y1 - line.bbox.y0,
          },
        })),
      };
    } finally {
      await worker.terminate();
    }
  }
}
