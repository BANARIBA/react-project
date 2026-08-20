import { HttpException, Inject, Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { Project } from './entities/project.entity';
import { IProject } from './types';
import { ErrorHandleException } from '../../common/handlers';
import { PaginationDto } from '../../common/dtos';

@Injectable()
export class ProjectsService {
  constructor(
    @Inject('ProjectModel') private readonly projectModel: Model<Project>,
  ) {}

  public async create(createProjectDto: CreateProjectDto): Promise<IProject> {
    try {
      const newProject = new this.projectModel(createProjectDto);
      return await newProject.save();
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }

  public async findAll(
    queryParams: PaginationDto,
  ): Promise<{ data: IProject[]; total: number }> {
    try {
      const { limit = 10, skip = 0 } = queryParams;
      const [projects, total] = await Promise.all([
        this.projectModel
          .find({ is_active: true })
          .sort({ created_at: -1 })
          .skip(skip * limit)
          .limit(limit),
        this.projectModel.countDocuments({ is_active: true }),
      ]);
      return { data: projects, total };
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }

  public async findOne(id: string): Promise<IProject> {
    try {
      const project = await this.projectModel.findById(id);
      if (!project) {
        throw new HttpException(`Project with ID ${id} not found`, 404);
      }
      return project;
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }

  public async update(
    id: string,
    updateProjectDto: UpdateProjectDto,
  ): Promise<IProject> {
    try {
      const updateProject = await this.projectModel.findOneAndUpdate(
        { _id: id },
        { ...updateProjectDto, updated_at: new Date() },
        { returnDocument: 'after' },
      );
      if (!updateProject) {
        throw new HttpException(`Project with ID ${id} not found`, 404);
      }
      return updateProject;
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }

  public async remove(id: string): Promise<IProject> {
    try {
      const savedProject = await this.projectModel.findOneAndUpdate(
        { _id: id },
        { is_active: false, deleted_at: new Date() },
        { returnDocument: 'after' },
      );
      if (!savedProject) {
        throw new HttpException(`Project with ID ${id} not found`, 404);
      }
      return savedProject;
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }

  public async reactivate(id: string): Promise<IProject> {
    try {
      const savedProject = await this.projectModel.findOneAndUpdate(
        { _id: id },
        { is_active: true, deleted_at: null },
        { returnDocument: 'after' },
      );
      if (!savedProject) {
        throw new HttpException(`Project with ID ${id} not found`, 404);
      }
      return savedProject;
    } catch (error) {
      throw ErrorHandleException(error);
    }
  }
}
