'use client';

import { Task } from '@/lib/api';
import { Edit2, Trash2, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'completed':
        return { 
          color: 'bg-emerald-100 text-emerald-700 border-emerald-200',
          icon: <CheckCircle className="w-3.5 h-3.5" />
        };
      case 'in-progress':
        return { 
          color: 'bg-amber-100 text-amber-700 border-amber-200',
          icon: <Clock className="w-3.5 h-3.5" />
        };
      default:
        return { 
          color: 'bg-slate-100 text-slate-700 border-slate-200',
          icon: <AlertCircle className="w-3.5 h-3.5" />
        };
    }
  };

  const statusInfo = getStatusInfo(task.status);

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group animate-fade-in">
      <div className="flex justify-between items-start mb-4">
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${statusInfo.color}`}>
          {statusInfo.icon}
          <span className="capitalize">{task.status.replace('-', ' ')}</span>
        </div>
        <div className="flex gap-1 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onEdit(task)}
            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit Task"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onDelete(task._id)}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete Task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">{task.title}</h3>
      <p className="text-slate-500 text-sm mb-6 flex-1 line-clamp-3">
        {task.description || 'No description provided.'}
      </p>
      
      <div className="pt-4 border-t border-slate-50 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Clock className="w-3.5 h-3.5" />
          <span>{new Date(task.createdDate || task.createdAt).toLocaleDateString(undefined, { 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
          })}</span>
        </div>
      </div>
    </div>
  );
}
