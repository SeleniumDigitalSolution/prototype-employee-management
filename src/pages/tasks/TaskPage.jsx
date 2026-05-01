import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../hooks/useToast.js';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { ROLES, LABEL } from '../../config/constants.js';
import Modal from '../../components/ui/Modal.jsx';
import TaskKanban from './TaskKanban.jsx';
import TaskForm from './TaskForm.jsx';
import TaskDetailModal from './TaskDetailModal.jsx';

export default function TaskPage() {
  const { user } = useAuth();
  const { tasks, setTasks, employees } = useData();
  const { showToast } = useToast();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const isAdminOrManager = user?.role === ROLES.ADMIN || user?.role === ROLES.MANAGER;

  // Filter tasks: Karyawan only sees their own tasks
  const displayTasks = isAdminOrManager 
    ? tasks 
    : tasks.filter(t => t.assigneeId === user?.id);

  const handleCreateTask = (newTask) => {
    setTasks(prev => [...prev, newTask]);
    setIsFormOpen(false);
    showToast('Task baru berhasil ditambahkan', 'success');
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    setSelectedTask(null);
    showToast('Task berhasil diperbarui', 'success');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>
            Manajemen Task
          </h1>
          <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>
            {isAdminOrManager 
              ? 'Pantau progress dan berikan tugas kepada tim Anda.' 
              : 'Daftar task yang ditugaskan kepada Anda.'}
          </p>
        </div>

        {isAdminOrManager && (
          <button
            onClick={() => setIsFormOpen(true)}
            style={{
              padding: '10px 20px',
              borderRadius: RADIUS.MD,
              border: 'none',
              backgroundColor: COLORS.PRIMARY,
              color: COLORS.TEXT_WHITE,
              fontSize: FONT.SIZE_SM,
              fontWeight: FONT.WEIGHT_SEMIBOLD,
              cursor: 'pointer',
              boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3)',
            }}
          >
            + {LABEL.BUAT_TASK}
          </button>
        )}
      </div>

      <TaskKanban 
        tasks={displayTasks} 
        employees={employees} 
        onTaskClick={(task) => setSelectedTask(task)} 
      />

      {/* Modal Buat Task Baru */}
      <Modal 
        isOpen={isFormOpen} 
        title="Buat Task Baru" 
        onClose={() => setIsFormOpen(false)}
      >
        <TaskForm 
          employees={employees.filter(e => e.role === ROLES.KARYAWAN)} 
          currentUser={user}
          onSubmit={handleCreateTask}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>

      {/* Modal Detail / Update Task */}
      <Modal
        isOpen={!!selectedTask}
        title="Detail Task"
        onClose={() => setSelectedTask(null)}
      >
        {selectedTask && (
          <TaskDetailModal
            task={selectedTask}
            assignee={employees.find(e => e.id === selectedTask.assigneeId)}
            currentUser={user}
            onClose={() => setSelectedTask(null)}
            onUpdate={handleUpdateTask}
          />
        )}
      </Modal>

    </div>
  );
}
