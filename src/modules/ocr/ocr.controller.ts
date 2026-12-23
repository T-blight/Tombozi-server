import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { OcrService } from './ocr.service.js';

@Controller('ocr')
export class OcrController {
  constructor(
    private readonly ocrService: OcrService,
  ) {}

  @Post('recognize')
  @UseInterceptors(FileInterceptor('image'))
  async recognize(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({
            maxSize: 10 * 1024 * 1024,
          }),
          new FileTypeValidator({
            fileType: /image\/(jpeg|png|webp)$/,
          }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    const result = await this.ocrService.recognize(file.buffer);

    return {
      success: true,
      data: result,
    };
  }
}
