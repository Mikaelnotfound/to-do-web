'use client';

import { useState } from 'react';
import Input from "@/components/input";
import TaskCard from "@/components/task-card";
import Modal from "@/components/modal";

interface Tasks {
  title: string;
  dueDate?: string;
  description?: string;
  status: "pending" | "completed";
}

export default function MyLists() {
  const tasks: Tasks[] = [
    { title: "Finalizar relatório", dueDate: "2025-08-10", description: "Relatório anual de vendas.", status: "pending" },
    { title: "Comprar mantimentos", description: "Leite, pão, ovos, frutas.", status: "pending" },
    { title: "Agendar reunião com a equipe", dueDate: "2025-08-05", description: "Reunião para planejamento do próximo trimestre.", status: "completed" },
    { title: "Estudar Next.js", dueDate: "2025-08-15", description: "Focar em App Router e Server Components.", status: "pending" },
    { title: "Fazer exercícios", description: "Treino de pernas e cardio.", status: "completed" },
    { title: "Finalizar relatório", dueDate: "2025-08-10", description: "Relatório anual de vendas.", status: "pending" },
    { title: "Comprar mantimentos", description: "Leite, pão, ovos, frutas.", status: "pending" },
    { title: "Agendar reunião com a equipe", dueDate: "2025-08-05", description: "Reunião para planejamento do próximo trimestre.", status: "completed" },
    { title: "Estudar Next.js", dueDate: "2025-08-15", description: "Focar em App Router e Server Components.", status: "pending" },
    { title: "Fazer exercícios", description: "Treino de pernas e cardio.", status: "completed" },
    { title: "Finalizar relatório", dueDate: "2025-08-10", description: "Relatório anual de vendas.", status: "pending" },
    { title: "Comprar mantimentos", description: "Leite, pão, ovos, frutas.", status: "pending" },
    { title: "Agendar reunião com a equipe", dueDate: "2025-08-05", description: "Reunião para planejamento do próximo trimestre.", status: "completed" },
    { title: "Estudar Next.js", dueDate: "2025-08-15", description: "Focar em App Router e Server Components.", status: "pending" },
    { title: "Fazer exercícios", description: "Treino de pernas e cardio.", status: "completed" },
    { title: "Finalizar relatório", dueDate: "2025-08-10", description: "Relatório anual de vendas.", status: "pending" },
    { title: "Comprar mantimentos", description: "Leite, pão, ovos, frutas.", status: "pending" },
    { title: "Agendar reunião com a equipe", dueDate: "2025-08-05", description: "Reunião para planejamento do próximo trimestre.", status: "completed" },
    { title: "Estudar Next.js", dueDate: "2025-08-15", description: "Focar em App Router e Server Components.", status: "pending" },
    { title: "Fazer exercícios", description: "Treino de pernas e cardio.", status: "completed" },
    
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Tasks | null>(null);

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
      <div className="p-2 md:p-8 h-full w-3/4 bg-white rounded shadow select-none">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-900">My tasks</h1>

        <div className="mb-8 max-w-lg mx-auto">
          <div className="relative gap-4">
            <Input type="search"
              placeholder="Search tasks..."
              width="w-full" />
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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 w-full p-3 overflow-y-auto h-[55vh]">
          {tasks.map((task, index) => (
            <div key={index} onClick={() => handleCardClick(task)} 
            className={`rounded-lg cursor-pointer ${(task.status === "completed" ? "bg-green-500" : "")}`}>
              <TaskCard task={task} />
            </div>
          ))}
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
