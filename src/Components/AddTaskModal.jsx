import React, { useEffect, useRef, useState } from "react";

const AddTaskModal = ({ open, onClose, onAdd }) => {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0);
    } else {
      setText("");
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    onClose();
  };
  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 grid place-items-center p-4">
      <div className="card w-full max-w-lg">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <h3 className="text-xl font-semibold">Add Task</h3>
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What do you need to do?"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="icon-btn px-4">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;
