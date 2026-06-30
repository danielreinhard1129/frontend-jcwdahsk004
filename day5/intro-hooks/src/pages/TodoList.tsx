import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface Todo {
  todo: string;
  isDone: boolean;
}

function TodoList() {
  const [newTodo, setNewTodo] = useState<string>("");

  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAddTodo = () => {
    const temp = [...todos];
    temp.push({ todo: newTodo, isDone: false });
    setTodos(temp);
    setNewTodo("");
  };

  const handleDeleteTodo = (index: number) => {
    const temp = [...todos];
    temp.splice(index, 1);
    setTodos(temp);
  };

  const handleDone = (value: boolean, index: number) => {
    const temp = [...todos];
    temp[index].isDone = value;
    setTodos(temp);
  };

  return (
    <div>
      {/* Navbar */}
      <div className="bg-green-500 text-white px-16 py-4">
        <p className="text-2xl">TODO LIST</p>
      </div>

      {/* Dialog Create Todo */}
      <div className="px-16 py-12 flex justify-end">
        <Dialog>
          <form>
            <DialogTrigger asChild>
              <Button variant="outline">Add new todo</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
              <DialogHeader>
                <DialogTitle>Add new todo</DialogTitle>
                <DialogDescription>
                  Add your todo here. Click save when you&apos;re done.
                </DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <Label htmlFor="todo">Todo</Label>
                  <Input
                    id="todo"
                    name="todo"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                  />
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>

                <DialogClose asChild>
                  <Button onClick={handleAddTodo}>Save changes</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
      </div>

      {/* Table */}
      <div className="px-16">
        <Table>
          <TableCaption>A list of your recent invoices.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Done</TableHead>

              <TableHead>Todo</TableHead>

              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {todos.map((todo, index) => {
              return (
                <TableRow>
                  <TableCell className="font-medium">
                    <Checkbox
                      checked={todo.isDone}
                      onCheckedChange={(checked) =>
                        handleDone(Boolean(checked), index)
                      }
                    />
                  </TableCell>
                  <TableCell className={todo.isDone ? "line-through" : ""}>
                    {todo.todo}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="destructive"
                      onClick={() => handleDeleteTodo(index)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default TodoList;
