import React from 'react';

interface TaskCardProps {
  task: {
    title: string;
    dueDate?: string;
  };
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  return (
    <div className="bg-primary p-4 rounded-lg w-full h-full shadow-black">
      <h3 className="text-lg font-bold text-text-primary">{task.title}</h3>
      {task.dueDate && <p className="text-sm text-text-secondary">Due: {task.dueDate}</p>}
    </div>
  );
};

export default TaskCard;