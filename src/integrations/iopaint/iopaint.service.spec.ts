import { Test, TestingModule } from '@nestjs/testing';
import { IopaintService } from './iopaint.service.js';

describe('IopaintService', () => {
  let service: IopaintService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IopaintService],
    }).compile();

    service = module.get<IopaintService>(IopaintService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
