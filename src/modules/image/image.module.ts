import { Module } from '@nestjs/common';
import { ImageService } from './image.service.js';
import { ImageController } from './image.controller.js';

@Module({
  controllers: [ImageController],
  providers: [ImageService],
})
export class ImageModule {}
