'use client';

import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const INITIAL_TASKS = [
  { id: 't1', title: 'Configure OAuth & role permissions', status: 'done', tag: 'Auth' },
  { id: 't2', title: 'Implement AI sprint summary endpoint', status: 'active', tag: 'AI API' },
  { id: 't3', title: 'Add webhook retry queue with backoff', status: 'active', tag: 'Backend' },
  { id: 't4', title: 'Optimize PostgreSQL task index', status: 'done', tag: 'Database' },
];

export function NexusWorkflowDemo() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'done' ? 'active' : 'done' } : t
      )
    );
  };

  const completedCount = tasks.filter((t) => t.status === 'done').length;

  return (
    <div className="border border-white/15 bg-[#171918] text-[#F5F4F0] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#C66A45]">
            Interactive Sprint Workspace
          </p>
          <h3 className="font-serif text-2xl">Nexus Workflow Board</h3>
        </div>
        <span className="font-mono text-xs text-white/70">
          {completedCount} / {tasks.length} Completed
        </span>
      </div>

      <div className="space-y-2.5">
        {tasks.map((task) => {
          const isDone = task.status === 'done';
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => toggleTask(task.id)}
              className="w-full flex items-center justify-between border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-white/25"
            >
              <div className="flex items-center gap-3">
                {isDone ? (
                  <CheckCircle2 className="h-4 w-4 text-[#C66A45] shrink-0" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4 text-white/40 shrink-0" aria-hidden="true" />
                )}
                <span className={`text-sm ${isDone ? 'line-through text-white/45' : 'text-white'}`}>
                  {task.title}
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/50 border border-white/10 px-2 py-0.5">
                {task.tag}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
