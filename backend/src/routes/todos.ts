import { Router, Request, Response } from 'express';
import { Todo, CreateTodoRequest } from '../types';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// TODO: Implement in-memory storage for todos
// Hint: Create an array to store todos: Todo[]
const todos: Todo[] = [];

// TODO: GET /api/todos - Get all todos
// Implementation hints:
// - Return all todos from storage
// - Should return JSON array of todos
router.get('/', (req: Request, res: Response) => {
  // TODO: Implement this endpoint
  // Return all todos from your storage
  res.json(todos);
});

// TODO: POST /api/todos - Create a new todo
// Implementation hints:
// - Validate that 'text' is provided in request body
// - Generate unique ID (use uuid)
// - Set completed to false
// - Set createdAt to current ISO string
// - Add to storage and return the created todo
router.post('/', (req: Request<{}, {}, CreateTodoRequest>, res: Response) => {
  // TODO: Implement this endpoint
  // 1. Extract text from req.body
  // 2. Validate text is not empty
  // 3. Create new todo with id, text, completed: false, createdAt
  // 4. Add to storage
  // 5. Return created todo with status 201
  const { text } = req.body;
  if (!text?.trim()) return res.status(400).json({ error: 'Text required' });

  const newTodo: Todo = {
    id: uuidv4(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);
  return res.status(201).json(newTodo);
});

// TODO: PUT /api/todos/:id - Toggle todo completion
// Implementation hints:
// - Find todo by ID from URL params
// - Return 404 if not found
// - Toggle the 'completed' status
// - Return updated todo
router.put('/:id', (req: Request, res: Response) => {
  // TODO: Implement this endpoint
  // 1. Get id from req.params.id
  // 2. Find todo in storage
  // 3. Return 404 if not found
  // 4. Toggle completed status
  // 5. Return updated todo
  const { id } = req.params;
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  todo.completed = !todo.completed;
  return res.json(todo);
});

// TODO: DELETE /api/todos/:id - Delete a todo
// Implementation hints:
// - Find todo by ID from URL params
// - Return 404 if not found
// - Remove from storage
// - Return the deleted todo
router.delete('/:id', (req: Request, res: Response) => {
  // TODO: Implement this endpoint
  // 1. Get id from req.params.id
  // 2. Find todo index in storage
  // 3. Return 404 if not found
  // 4. Remove from storage (use splice)
  // 5. Return deleted todo

  const { id } = req.params;
  const todoIndex = todos.findIndex(t => t.id === id);

  if (todoIndex === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  const [deletedTodo] = todos.splice(todoIndex, 1);
  return res.json(deletedTodo);
});

export default router;
