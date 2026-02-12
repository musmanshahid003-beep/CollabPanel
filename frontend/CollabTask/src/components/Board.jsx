import React from 'react';
import { DndContext, useDraggable, useDroppable, closestCorners } from '@dnd-kit/core';

// 1. THIS IS THE DRAGGABLE CARD
const DraggableCard = ({ task, borderColor, onDelete }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task._id,
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: 50,
  } : undefined;

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...listeners} 
      {...attributes}
      className={`bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-xl border-l-4 ${borderColor} group relative cursor-grab active:cursor-grabbing transition-shadow ${isDragging ? 'opacity-50' : 'opacity-100'}`}
    >
      <h3 className={`font-bold text-white text-lg ${task.status === 'done' ? 'line-through text-slate-500' : ''}`}>
        {task.title}
      </h3>
      <p className="text-slate-400 text-sm mt-2">{task.description}</p>

      <button 
        onPointerDown={(e) => e.stopPropagation()} // Prevents drag when clicking delete
        onClick={() => onDelete(task._id)}
        className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center text-slate-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
      >
        <span className="text-sm font-bold">✕</span>
      </button>
    </div>
  );
};

// 2. THIS IS THE DROPPABLE COLUMN
const DroppableColumn = ({ id, title, tasks, color, onDelete }) => {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2 px-2">
        <div className={`w-3 h-3 rounded-full ${color}`}></div>
        <h2 className="font-bold uppercase tracking-wider text-sm text-slate-400">{title}</h2>
        <span className="ml-auto bg-slate-800 px-2 py-0.5 rounded text-xs">{tasks.length}</span>
      </div>
      
      <div 
        ref={setNodeRef} 
        className={`space-y-4 p-3 rounded-2xl border transition-colors min-h-[450px] ${isOver ? 'bg-slate-800/50 border-blue-500/50' : 'bg-slate-900/50 border-slate-800'}`}
      >
        {tasks.map(task => (
          <DraggableCard 
            key={task._id} 
            task={task} 
            borderColor={id === 'todo' ? 'border-l-blue-500' : id === 'in-progress' ? 'border-l-yellow-500' : 'border-l-green-500'} 
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
};

// 3. THE MAIN BOARD
const Board = ({ tasks, setShowModal, onDelete, onDragEnd }) => {
  return (
    <DndContext collisionDetection={closestCorners} onDragEnd={onDragEnd}>
      <div className="min-h-screen bg-[#0f172a] text-slate-200 p-4 md:p-10">
        <header className="max-w-7xl mx-auto flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-black text-white">Team<span className="text-blue-500">Flow</span></h1>
          </div>
          <button onClick={() => setShowModal(true)} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl transition-all">
            + New Task
          </button>
        </header>

        <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <DroppableColumn id="todo" title="To Do" color="bg-blue-500" tasks={tasks.filter(t => t.status === 'todo')} onDelete={onDelete} />
          <DroppableColumn id="in-progress" title="In Progress" color="bg-yellow-500" tasks={tasks.filter(t => t.status === 'in-progress')} onDelete={onDelete} />
          <DroppableColumn id="done" title="Done" color="bg-green-500" tasks={tasks.filter(t => t.status === 'done')} onDelete={onDelete} />
        </main>
      </div>
    </DndContext>
  );
};

export default Board;