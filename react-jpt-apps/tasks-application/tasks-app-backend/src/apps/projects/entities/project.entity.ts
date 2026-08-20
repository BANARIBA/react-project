import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProjectDocument = HydratedDocument<Project>;

@Schema({
  versionKey: false,
  timestamps: false,
})
export class Project {
  @Prop({
    type: String,
    required: [true, 'Project name is required'],
    unique: true,
    trim: true,
  })
  public project_name!: string;
  @Prop({
    type: String,
    required: [true, 'Client name is required'],
    trim: true,
  })
  public client_name!: string;
  @Prop({
    type: String,
    required: [true, 'Description is required'],
    trim: true,
  })
  public description!: string;
  @Prop({
    type: Boolean,
    default: true,
  })
  public is_active!: boolean;
  @Prop({
    type: Date,
    default: Date.now,
  })
  created_at?: Date;
  @Prop({
    type: Date,
    default: Date.now,
  })
  updated_at?: Date;
  @Prop({
    type: Date,
    default: Date.now,
  })
  deleted_at?: Date;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
