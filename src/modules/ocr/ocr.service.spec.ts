import { Test, type TestingModule } from '@nestjs/testing';
import { OcrService } from './ocr.service.js';

describe('OcrService', () => {
  let service: OcrService;
  const provider = {
    recognize: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OcrService,
        {
          provide: 'OCR_PROVIDER',
          useValue: provider,
        },
      ],
    }).compile();

    service = module.get<OcrService>(OcrService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should recognize text using the OCR provider', async () => {
    const image = Buffer.from('image data');
    provider.recognize.mockResolvedValue('recognized text');

    await expect(service.recognize(image)).resolves.toBe('recognized text');
    expect(provider.recognize).toHaveBeenCalledOnce();
    expect(provider.recognize).toHaveBeenCalledWith(image);
  });
});
