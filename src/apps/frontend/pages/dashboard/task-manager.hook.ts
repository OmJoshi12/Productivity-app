import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import TaskService, { Task } from 'frontend/services/task.service';
import { getAccessTokenFromStorage } from 'frontend/utils/storage-util';

export const useTaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [status, setStatus] = useState('pending');
  
  // Edit states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editPriority, setEditPriority] = useState('medium');
  const [editStatus, setEditStatus] = useState('pending');

  const taskService = new TaskService();

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    try {
      const token = getAccessTokenFromStorage();
      if (!token) {
        // Only logout if token is explicitly missing/invalid when we expect it
        // For now just return empty
        return;
      }
      const response = await taskService.list(token);
      if (response.data) {
        setTasks(response.data.items);
      }
    } catch (error) {
      toast.error('Failed to fetch tasks');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTask = async () => {
    if (!title.trim() || !description.trim()) {
      toast.error('Title and description are required');
      return;
    }

    setIsCreating(true);
    try {
      const token = getAccessTokenFromStorage();
      if (!token) {
        toast.error('You must be logged in');
        return;
      }
      
      const response = await taskService.create(token, title, description, priority, status);
      if (response.data) {
        setTasks((prev) => [response.data as Task, ...prev]);
        setTitle('');
        setDescription('');
        setPriority('medium');
        setStatus('pending');
        toast.success('Task created successfully');
      }
    } catch (error) {
      toast.error('Failed to create task');
    } finally {
      setIsCreating(false);
    }
  };

  const seedSampleTasks = async () => {
    setIsCreating(true);
    try {
      const token = getAccessTokenFromStorage();
      if (!token) {
        toast.error('You must be logged in');
        return;
      }

      const sampleTasks = Array.from({ length: 10 }, (_, i) => ({
        title: `Sample Task ${i + 1}`,
        description: `This is a sample task description for task ${i + 1}. It has some content to demonstrate the layout.`,
        priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
        status: ['pending', 'in_progress', 'completed'][Math.floor(Math.random() * 3)],
      }));

      // Create tasks sequentially to avoid overwhelming the server or hitting rate limits
      for (const task of sampleTasks) {
        await taskService.create(token, task.title, task.description, task.priority, task.status);
      }
      
      toast.success('Sample tasks seeded successfully');
      fetchTasks();
    } catch (error) {
      console.error(error);
      toast.error('Failed to seed tasks');
    } finally {
      setIsCreating(false);
    }
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority || 'medium');
    setEditStatus(task.status || 'pending');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
    setEditPriority('medium');
    setEditStatus('pending');
  };

  const updateTask = async () => {
    if (!editingId || !editTitle.trim() || !editDescription.trim()) {
       toast.error('Title and description are required');
       return;
    }

    setIsUpdating(true);
    try {
        const token = getAccessTokenFromStorage();
        if (!token) return;

        const response = await taskService.update(token, editingId, editTitle, editDescription, editPriority, editStatus);
        if (response.data) {
            setTasks((prev) => prev.map(t => t.id === editingId ? response.data as Task : t));
            setEditingId(null);
            toast.success('Task updated successfully');
        }
    } catch (error) {
        toast.error('Failed to update task');
    } finally {
        setIsUpdating(false);
    }
  };

  const deleteTask = async (id: string) => {
    setIsDeleting(true);
    try {
        const token = getAccessTokenFromStorage();
        if (!token) return;

        await taskService.delete(token, id);
        setTasks((prev) => prev.filter(t => t.id !== id));
        toast.success('Task deleted successfully');
    } catch (error) {
        toast.error('Failed to delete task');
    } finally {
        setIsDeleting(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return {
    tasks,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    title,
    setTitle,
    description,
    setDescription,
    priority,
    setPriority,
    status,
    setStatus,
    editingId,
    editTitle,
    setEditTitle,
    editDescription,
    setEditDescription,
    editPriority,
    setEditPriority,
    editStatus,
    setEditStatus,
    createTask,
    seedSampleTasks,
    startEdit,
    cancelEdit,
    updateTask,
    deleteTask,
    refreshTasks: fetchTasks,
  };
};
