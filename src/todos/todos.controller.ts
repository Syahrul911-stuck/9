import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';

import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Controller('api/v1/todos')
export class TodosController {
  constructor(
    private readonly todosService: TodosService,
  ) {}

  // POST /api/v1/todos
  @Post()
  create(
    @Body() createTodoDto: CreateTodoDto,
  ) {
    return this.todosService.create(createTodoDto);
  }

  // GET /api/v1/todos
  // GET /api/v1/todos?completed=true
  @Get()
  findAll(
    @Query('completed') completed?: string,
  ) {
    if (completed !== undefined) {
      return this.todosService.findAll(
        completed === 'true',
      );
    }

    return this.todosService.findAll();
  }

  // GET /api/v1/todos/:id
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.todosService.findOne(id);
  }

  // PUT /api/v1/todos/:id
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTodoDto: UpdateTodoDto,
  ) {
    return this.todosService.update(
      id,
      updateTodoDto,
    );
  }

  // DELETE /api/v1/todos/:id
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.todosService.remove(id);
  }
}