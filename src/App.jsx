import React, { useMemo, useState } from "react";
import Header from "./Components/Header";
import FilterSelect from "./Components/FilterSelect";
import AddTaskModal from "./Components/AddTaskModal";
import TodoItem from "./Components/TodoItem";

const seed = [
  {
    id: crypto.randomUUID(),
    title: "Prepare Project Report",
    completed: true,
    createdAt: new Date(),
  },
  {
    id: crypto.randomUUID(),
    title: "Team Meeting with Clients",
    completed: false,
    createdAt: new Date(Date.now() - 3 * 3600_000),
  },
  {
    id: crypto.randomUUID(),
    title: "Review Pull Requests",
    completed: false,
    createdAt: new Date(Date.now() - 10 * 3600_000),
  },
  {
    id: crypto.randomUUID(),
    title: "Update Website Content",
    completed: false,
    createdAt: new Date("2025-08-21T16:45:00"),
  },
  {
    id: crypto.randomUUID(),
    title: "Design Homepage Banner",
    completed: true,
    createdAt: new Date("2025-08-22T10:10:00"),
  },
];

const App = () => {
  const [todos, setTodos] = useState(seed);
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((t) => !t.completed);
      case "completed":
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const addTodo = (title) => {
    setTodos((prev) => [
      {
        id: crypto.randomUUID(),
        title,
        completed: false,
        createdAt: new Date(),
      },
      ...prev,
    ]);
  };
  const toggle = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  const edit = (id, title) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
  const del = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));
  return (
    <div className="min-h-full ">
      <Header />

      <main className="max-w-3xl mx-auto px-4">
        <div className="flex items-center justify-between">
          <button
            className="btn-primary bg-[#646eed] py-3 px-8 rounded-lg font-medium text-lg text-white "
            onClick={() => setOpen(true)}
          >
            Add Task
          </button>
          <FilterSelect value={filter} onChange={setFilter} />
        </div>

        <section className="mt-6 space-y-4">
          {filtered.length === 0 ? (
            <p className="text-center text-2xl text-slate-500">
              No tasks here — add one !
            </p>
          ) : (
            filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggle}
                onEdit={edit}
                onDelete={del}
              />
            ))
          )}
        </section>
      </main>

      <AddTaskModal
        open={open}
        onClose={() => setOpen(false)}
        onAdd={addTodo}
      />
    </div>
  );
};

export default App;
