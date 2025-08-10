'use client';

import { useState } from 'react';
import TaskCard from "@/components/task-card";
import Modal from "@/components/modal";

interface Tasks {
  title: string;
  dueDate?: string;
  description?: string;
  status: "pending" | "completed";
}

const alltasks: Tasks[] = [
  { title: "Task 1", dueDate: "2023-10-01", description: "Description for Task 1", status: "pending" },
  { title: "Task 2", dueDate: "2023-10-02", description: "Description for Task 2", status: "completed" },
  { title: "Task 3", dueDate: "2023-10-03", description: "Description for Task 3", status: "pending" },
  { title: "Task 4", dueDate: "2023-10-01", description: "Description for Task 1", status: "pending" },
  { title: "Task 5", dueDate: "2023-10-02", description: "Description for Task 2", status: "completed" },
  { title: "Task 6", dueDate: "2023-10-03", description: "Description for Task 3", status: "pending" },
  { title: "Task 7", dueDate: "2023-10-01", description: "Description for Task 1", status: "pending" },
  { title: "Task 8", dueDate: "2023-10-02", description: "Description for Task 2", status: "completed" },
  { title: "Task 9", dueDate: "2023-10-03", description: "Description for Task 3", status: "pending" },
  { title: "Task 10", dueDate: "2023-10-01", description: "Description for Task 1", status: "pending" },
  { title: "Task 11", dueDate: "2023-10-02", description: "Description for Task 2", status: "completed" },
  { title: "Task 12", dueDate: "2023-10-03", description: "Description for Task 3", status: "pending" },
  { title: "Task 13", dueDate: "2023-10-01", description: "Description for Task 1", status: "pending" },
  { title: "Task 14", dueDate: "2023-10-02", description: "Description for Task 2", status: "completed" },
  { title: "Task 15", dueDate: "2023-10-03", description: "Description for Task 3", status: "pending" },
];

export default function MyLists() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState<Tasks[]>(alltasks);
  const [selectedTask, setSelectedTask] = useState<Tasks | null>(null);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchterm = event.target.value;
    setSearchTerm(newSearchterm);
    const results = alltasks.filter(task =>
      task.title.toLowerCase().includes(newSearchterm.toLowerCase())
    );
    setFilteredData(results);
  };
  const handleCardClick = (task: Tasks) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  return (
    <>
      <div className="p-2 md:p-8 h-full w-full md:w-3/4 bg-white rounded shadow select-none">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-900">My tasks</h1>

        <div className="mb-8 max-w-lg mx-auto">
          <div className="relative gap-4">
            <input type="search"
              placeholder="Search tasks..."
              className="w-full rounded-md p-2 focus:outline-none focus:ring-2 shadow-black"
              value={searchTerm}
              onChange={handleSearchChange} />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-accent">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 w-full p-3 overflow-y-auto min-h-[55vh]">
          {filteredData.length === 0 ? (
            <div className="col-span-full text-center text-gray-500">
              No tasks found.
            </div>
          ) : (
            filteredData.map((task, index) => (
              <TaskCard key={index} task={task} onClick={() => handleCardClick(task)} />
            ))
          )}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={selectedTask ? selectedTask.title : "Detalhes da Tarefa"}
      >
        {selectedTask && (
          <div>
            <p><strong>Descrição:</strong> {selectedTask.description || "Nenhuma descrição fornecida."}</p>
            <p><strong>Data de Vencimento:</strong> {selectedTask.dueDate || "Nenhuma data definida."}</p>
            <p><strong>Status:</strong> {selectedTask.status}</p>
          </div>
        )}
      </Modal>
    </>
  );
}
