import React from 'react';

interface TaskCardProps {
  task: {
    title: string;
    dueDate?: string;
    status: 'pending' | 'completed';
  };
  onClick: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
  const cardClasses = `
    bg-primary p-4 rounded-lg w-full shadow-black cursor-pointer
    ${task.status === 'completed' ? 'bg-green-500' : ''}
  `;

  return (
    <div className={cardClasses} onClick={onClick}>
      <h3 className="text-lg font-bold text-text-primary">{task.title}</h3>
      {task.dueDate && <p className="text-sm text-text-secondary">Due: {task.dueDate}</p>}
    </div>
  );
};

export default TaskCard;