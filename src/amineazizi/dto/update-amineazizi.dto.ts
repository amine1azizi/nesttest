import { PartialType } from '@nestjs/mapped-types';
import { CreateAmineAziziDto } from './create-amineazizi.dto';

export class UpdateAmineaziziDto extends PartialType(CreateAmineAziziDto) {}
