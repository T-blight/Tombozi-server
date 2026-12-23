import { OcrResult } from "./ocr-result.interface.js";

export interface OcrProvider {
  recognize(image: Buffer): Promise<OcrResult>;
}
