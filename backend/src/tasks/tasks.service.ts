import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async create(createTaskDto: CreateTaskDto, userId: string): Promise<Task> {
    const task = new this.taskModel({
      ...createTaskDto,
      userId: new Types.ObjectId(userId),
    });
    return task.save();
  }

  async findAll(userId: string, userRole: Role): Promise<Task[]> {
    // ADMIN can see all tasks, USER can only see their own
    if (userRole === Role.ADMIN) {
      return this.taskModel.find().populate('userId', 'name email').exec();
    }
    return this.taskModel.find({ userId: new Types.ObjectId(userId) }).exec();
  }

  async findOne(id: string, userId: string, userRole: Role): Promise<Task> {
    const task = await this.taskModel.findById(id).exec();
    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // ADMIN can see all tasks, USER can only see their own
    if (userRole !== Role.ADMIN && task.userId.toString() !== userId) {
      throw new ForbiddenException('You can only view your own tasks');
    }

    return task;
  }

  async update(
    id: string,
    updateTaskDto: UpdateTaskDto,
    userId: string,
    userRole: Role,
  ): Promise<Task> {
    const task = await this.taskModel.findById(id).exec();
    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Only USER can edit their own tasks
    if (userRole !== Role.USER || task.userId.toString() !== userId) {
      throw new ForbiddenException('You can only edit your own tasks');
    }

    Object.assign(task, updateTaskDto);
    return task.save();
  }

  async remove(id: string, userRole: Role): Promise<void> {
    // Only ADMIN can delete tasks
    if (userRole !== Role.ADMIN) {
      throw new ForbiddenException('Only admins can delete tasks');
    }

    const result = await this.taskModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('Task not found');
    }
  }

  async toggleComplete(id: string, userId: string, userRole: Role): Promise<Task> {
    const task = await this.taskModel.findById(id).exec();
    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Only USER can toggle their own tasks
    if (userRole !== Role.USER || task.userId.toString() !== userId) {
      throw new ForbiddenException('You can only update your own tasks');
    }

    task.isCompleted = !task.isCompleted;
    return task.save();
  }
}

