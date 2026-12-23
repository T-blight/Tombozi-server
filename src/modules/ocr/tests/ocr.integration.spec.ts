import { Test, type INestApplication, type TestingModule } from '@nestjs/testing';
import { readFile } from 'node:fs/promises';
import request from 'supertest';
import { OcrModule } from '../ocr.module.js';
import { OcrService } from '../ocr.service.js';

describe('OCR module integration', () => {
  let app: INestApplication;
  let service: OcrService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [OcrModule],
    }).compile();

    app = module.createNestApplication();
    await app.init();
    service = module.get<OcrService>(OcrService);
  });

  afterEach(async () => {
    await app.close();
  });

  it('should resolve OcrService from OcrModule', () => {
    expect(service).toBeDefined();
  });

  it('should return the OCR result from the recognize endpoint', async () => {
    const image = await readFile(new URL('./fixtures/image.png', import.meta.url));

    const response = await request(app.getHttpServer())
      .post('/ocr/recognize')
      .attach('image', image, {
        filename: 'image.png',
        contentType: 'image/png',
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    console.log('OCR result:', response.body.data.text);
    expect(response.body.data.text.trim()).not.toBe('');
    expect(response.body.data.regions.length).toBeGreaterThan(0);
  }, 30_000);
});
