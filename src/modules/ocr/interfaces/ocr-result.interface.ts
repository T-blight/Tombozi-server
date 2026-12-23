export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface OcrRegion {
  text: string;
  boundingBox: BoundingBox;
  confidence: number;
}

export interface OcrResult {
  text: string;
  regions: OcrRegion[];
}