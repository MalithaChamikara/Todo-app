import { Injectable } from '@nestjs/common';
import { UUID } from 'crypto';
import { todo } from 'node:test';
import { Todo } from 'src/entities/todo.entity';
import {v4 as uuidv4} from 'uuid';

@Injectable()
export class TodoService {
    private todos: Todo[] = [];

    findAll():Todo[] {
        return this.todos;
    }

    create(title:string) :Todo {
        const todo:Todo = {
            id:uuidv4(),
            title,
            createdAt: new Date()
        }
        this.todos.push(todo);
        return todo;
    }

    findOne(id:UUID):Todo | undefined{
        return this.todos.find((todo) => todo.id === id);
    }
}
