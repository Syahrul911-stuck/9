import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Todo } from './entities/todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepository: Repository<Todo>,
  ) {}

  // CREATE
  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const todo = this.todoRepository.create(createTodoDto);

    return await this.todoRepository.save(todo);
  }

  // GET ALL + FILTER COMPLETED
  async findAll(completed?: boolean): Promise<Todo[]> {
    if (completed !== undefined) {
      return await this.todoRepository.find({
        where: { completed },
      });
    }

    return await this.todoRepository.find();
  }

  // GET BY ID
  async findOne(id: number): Promise<Todo> {
    const todo = await this.todoRepository.findOne({
      where: { id },
    });

    if (!todo) {
      throw new NotFoundException(
        `Todo dengan ID ${id} tidak ditemukan`,
      );
    }

    return todo;
  }

  // UPDATE
  async update(
    id: number,
    updateTodoDto: UpdateTodoDto,
  ): Promise<Todo> {
    const todo = await this.findOne(id);

    Object.assign(todo, updateTodoDto);

    return await this.todoRepository.save(todo);
  }

  // DELETE
  async remove(id: number): Promise<{ message: string }> {
    const todo = await this.findOne(id);

    await this.todoRepository.remove(todo);

    return {
      message: 'Todo berhasil dihapus',
    };
  }
}