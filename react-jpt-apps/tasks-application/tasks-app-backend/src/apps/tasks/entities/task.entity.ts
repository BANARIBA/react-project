import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Types } from 'mongoose';
import { Project } from '../../projects/entities/project.entity';
import { TaskStatus } from '../consts';

export type TaskDocument = HydratedDocument<Task>;

@Schema({
  versionKey: false,
  timestamps: false,
})
export class Task {
  @Prop({
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  })
  name!: string;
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
    type: String,
    required: [true, 'Status is required'],
    enum: Object.values(TaskStatus),
    default: TaskStatus.PENDING,
  })
  public status!: string;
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
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: Project.name,
    required: [true, 'Project is required'],
  })
  project!: Types.ObjectId | Project;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
