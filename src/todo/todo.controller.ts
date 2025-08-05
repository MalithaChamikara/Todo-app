import { Controller,Get, HttpCode, Post,Body, Param } from '@nestjs/common';
import { TodoService } from './todo.service';
import { Todo } from 'src/entities/todo.entity';
import { UUID } from 'crypto';

@Controller('todo')
export class TodoController {
    // Inject todo service here
    constructor(private readonly todoService: TodoService){}

    @Get()
    findAll():Todo[] {
        return this.todoService.findAll();
    }

    @Post()
    @HttpCode(201)
    create(@Body('title') title:string): Todo {
        return this.todoService.create(title);
    }

    @Get(':id')
    findOne(@Param("id") id:UUID):Todo {
        return this.todoService.findOne(id);
    }
}
