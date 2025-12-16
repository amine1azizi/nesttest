import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AmineAziziDocument = HydratedDocument<AmineAzizi>;

@Schema()
export class AmineAzizi {
  @Prop({ required: true })
  FullName: string;

  @Prop({ required: true })
  Rank: number; // Values 1, 2, or 3 (Checked by Middleware)

  @Prop({ required: true })
  Salary: number;
}

export const AmineAziziSchema = SchemaFactory.createForClass(AmineAzizi);