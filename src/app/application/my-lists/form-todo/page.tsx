'use client';

import { useState } from "react";
import Input from "@/components/input";
import Select from "@/components/select";

interface Task {
  title: string;
  dueDate?: string;
  status: string; // 'pending' | 'completed'
  description?: string;
}

const statusOptions = [
  { label: 'Pendente', value: false },
  { label: 'Completo', value: true }
];

export default function FormTodo() {
  const [status, setStatus] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [formData, setFormData] = useState<Task>(
    { title: "", dueDate: "", status: false }
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: name === "status" ? value === "true" : value
    }));
  };


  const handlesubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const newTask: Task = {
      title: formData.title,
      dueDate: formData.dueDate,
      status: formData.status === "true"
    };

    setTasks(prevTasks => [...prevTasks, newTask]);
    // setFormData({
    //   title: '',
    //   dueDate: '',
    //   description: '',
    //   status: status === true ? 'completed' : 'pending',
    // });
    console.log("Form submitted");
    console.log(newTask)
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg relative border border-gray-300">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Create a new task</h2>
        <form onSubmit={handlesubmit}>
          <div className="mb-4">
            <Input
              label="Title"
              type="text"
              id="task"
              placeholder="Enter task title..."
              value={formData.title}
              onChange={handleChange}
              required />

            <Input
              label="Due Date"
              type="date"
              id="dueDate"
              placeholder="Select due date"
              value={formData.dueDate}
              onChange={handlesubmit} />

            <Select
              label="Status"
              id="status"
              placeholder="select status"
              options={statusOptions}
              value={status}
              onChange={setStatus} />
            <label htmlFor="description" className="block text-lg font-bold text-gray-700 mt-4">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter task description..."
              className="w-full p-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.description}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Add Task</button>
        </form>
      </div>
    </>
  );
}