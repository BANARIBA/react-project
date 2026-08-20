import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';
import { ErrorHandleException } from '../../common/handlers';
import { Project } from '../projects/entities/project.entity';

@Injectable()
export class TasksService {
  constructor(
    @Inject('TaskModel') private readonly taskModel: Model<Task>,
    @Inject('ProjectModel') private readonly projectModel: Model<Project>,
  ) {}

  public async create(createTaskDto: CreateTaskDto): Promise<Task> {
    try {
      const { project_id, ...restOfTask } = createTaskDto;
      const existsProject = await this.projectModel.findById(project_id);
      if (!existsProject) {
        throw new HttpException(
          `Project with ID ${createTaskDto.project_id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }
      if (!existsProject.is_active) {
        throw new HttpException(
          `Project with ID ${createTaskDto.project_id} is not active`,
          HttpStatus.BAD_REQUEST,
        );
      }
      const newTask = new this.taskModel({
        ...restOfTask,
        project: project_id,
      });
      return await newTask.save();
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }

  public async findAll(projectId: string): Promise<Task[]> {
    try {
      const tasks = await this.taskModel
        .find({ project: projectId, is_active: true })
        .populate('project', 'project_name description');
      return tasks;
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }

  public async findOne(id: string): Promise<Task> {
    try {
      const task = await this.taskModel
        .findOne({ _id: id })
        .populate('project', 'project_name description');
      if (!task) {
        throw new HttpException(
          `Task with ID ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }
      return task;
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }

  public async update(id: string, updateTaskDto: UpdateTaskDto): Promise<Task> {
    try {
      const { project_id, ...restOfTask } = updateTaskDto;
      let existsProject: Project | null = null;
      if (project_id) {
        existsProject = await this.projectModel.findById(project_id);
        if (!existsProject) {
          throw new HttpException(
            `Project with ID ${project_id} not found`,
            HttpStatus.NOT_FOUND,
          );
        }
      }
      const updatedTask = await this.taskModel.findByIdAndUpdate(
        id,
        { ...restOfTask, project: project_id },
        { new: true },
      );
      if (!updatedTask) {
        throw new HttpException(
          `Task with ID ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }
      return updatedTask;
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }

  public async remove(id: string): Promise<Task> {
    try {
      const deletedTask = await this.taskModel.findByIdAndUpdate(
        {
          _id: id,
        },
        {
          is_active: false,
          deleted_at: new Date(),
        },
        {
          returnDocument: 'after',
        },
      );
      if (!deletedTask) {
        throw new HttpException(
          `Task with ID ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }
      return deletedTask;
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }

  public async reactivate(id: string): Promise<Task> {
    try {
      const reactivatedTask = await this.taskModel.findByIdAndUpdate(
        {
          _id: id,
        },
        {
          is_active: true,
          deleted_at: null,
        },
        {
          returnDocument: 'after',
        },
      );
      if (!reactivatedTask) {
        throw new HttpException(
          `Task with ID ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }
      return reactivatedTask;
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }
}
