'use client';

import { useState } from "react";

import Input from "@/components/input";
import Select from "@/components/select";

export default function FormTodo() {
  const selectOptions = [
    { label: 'Pendente', value: 'Pending' },
    { label: 'Completo', value: 'Complete' }
  ];

  const [status, setStatus] = useState("");
  return (
    <>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg relative border border-gray-300">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Create a new task</h2>
        <form>
          <div className="mb-4">
            <label htmlFor="task" className="block text-lg font-bold text-gray-700 mt-4">Task</label>
            <Input
              type="text"
              id="task"
              placeholder="Enter task title..."
              required />

            <label htmlFor="dueDate" className="block text-lg font-bold text-gray-700 mt-4">Duedate</label>
            <Input
              type="date"
              id="dueDate"
              placeholder="Select due date" />

            <label htmlFor="status" className="block text-lg font-bold text-gray-700 mt-4">Status</label>
            <Select
              id="status"
              placeholder="select status"
              options={selectOptions}
              value={status}
              onChange={setStatus} />
          </div>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Add Task</button>
        </form>
      </div>
    </>
  );
}