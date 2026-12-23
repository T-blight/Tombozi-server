import { PartialType } from '@nestjs/mapped-types';
import { CreateTranslationDto } from './create-translation.dto.js';

export class UpdateTranslationDto extends PartialType(CreateTranslationDto) {}
