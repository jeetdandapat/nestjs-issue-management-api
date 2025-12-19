import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Issue extends Document {
  @Prop() title: string;
  @Prop() description: string;
  @Prop() status: string;
  @Prop() organizationId: string;
  @Prop() createdBy: string;
}

export const IssueSchema = SchemaFactory.createForClass(Issue);
