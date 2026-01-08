import * as React from 'react';
import { useTaskManager } from './task-manager.hook';
import Button from 'frontend/components/button';
import Select from 'frontend/components/select';
import { Input, VerticalStackLayout } from 'frontend/components';
import { ButtonKind } from 'frontend/types/button';

const Dashboard: React.FC = () => {
  const {
    tasks,
    isLoading,
    isCreating,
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
  } = useTaskManager();

  return (
    <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-title-md2 font-semibold text-black dark:text-white">
          Task Manager
        </h2>
        <div className="flex items-center gap-4">
            <Button
                kind={ButtonKind.SECONDARY}
                onClick={seedSampleTasks}
                isLoading={isCreating}
            >
                Sample Tasks
            </Button>
            <nav>
            <ol className="flex items-center gap-2">
                <li>
                <a className="font-medium" href="/">Dashboard</a>
                </li>
                <li className="font-medium">/</li>
                <li className="font-medium text-primary">Tasks</li>
            </ol>
            </nav>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-9 lg:grid-cols-2">
        <div className="flex flex-col gap-9">
          {/* Create Task Form */}
          <div className="rounded-xl border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
              <h3 className="font-medium text-black dark:text-white">
                Create New Task
              </h3>
            </div>
            <div className="p-6.5">
              <VerticalStackLayout gap={4}>
                <div>
                  <label className="mb-2.5 block text-black dark:text-white">
                    Title
                  </label>
                  <Input
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-2.5 block text-black dark:text-white">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Enter task description"
                    className="w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="mb-2.5 block text-black dark:text-white">
                            Priority
                        </label>
                        <Select
                            options={[
                                { label: 'Low', value: 'low' },
                                { label: 'Medium', value: 'medium' },
                                { label: 'High', value: 'high' },
                            ]}
                            value={priority}
                            handleChange={(e) => setPriority(e.target.value)}
                            isLoading={false}
                        />
                    </div>
                    <div>
                        <label className="mb-2.5 block text-black dark:text-white">
                            Status
                        </label>
                        <Select
                            options={[
                                { label: 'Pending', value: 'pending' },
                                { label: 'In Progress', value: 'in_progress' },
                                { label: 'Completed', value: 'completed' },
                            ]}
                            value={status}
                            handleChange={(e) => setStatus(e.target.value)}
                            isLoading={false}
                        />
                    </div>
                </div>

                <Button 
                  kind={ButtonKind.PRIMARY} 
                  onClick={createTask} 
                  isLoading={isCreating}
                  className="mt-2"
                >
                  Add Task
                </Button>
              </VerticalStackLayout>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-9">
          {/* Task List */}
          <div className="rounded-xl border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
              <h3 className="font-medium text-black dark:text-white">
                Your Tasks
              </h3>
            </div>
            <div className="p-6.5 flex flex-col gap-4 max-h-[600px] overflow-y-auto">
              {isLoading && tasks.length === 0 ? (
                <div className="flex justify-center p-8">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
                </div>
              ) : tasks.length === 0 ? (
                 <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="mb-3 rounded-full bg-gray-100 p-3 dark:bg-meta-4">
                      <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <p className="text-bodydark2">No tasks found.</p>
                    <p className="text-sm text-gray-400">Create one to get started!</p>
                 </div>
              ) : (
                tasks.map(task => (
                  <div key={task.id} className="relative rounded-lg border border-stroke bg-gray-50 p-4 transition-all hover:shadow-md dark:border-strokedark dark:bg-meta-4">
                    {editingId === task.id ? (
                      <div className="flex flex-col gap-3">
                        <Input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          placeholder="Task title"
                        />
                        <textarea
                          className="w-full rounded-lg border border-stroke bg-white py-2 px-3 focus:border-primary outline-none dark:bg-boxdark dark:border-strokedark"
                          rows={2}
                          value={editDescription}
                          onChange={(e) => setEditDescription(e.target.value)}
                          placeholder="Task description"
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Select
                                options={[
                                    { label: 'Low', value: 'low' },
                                    { label: 'Medium', value: 'medium' },
                                    { label: 'High', value: 'high' },
                                ]}
                                value={editPriority}
                                handleChange={(e) => setEditPriority(e.target.value)}
                                isLoading={false}
                            />
                            <Select
                                options={[
                                    { label: 'Pending', value: 'pending' },
                                    { label: 'In Progress', value: 'in_progress' },
                                    { label: 'Completed', value: 'completed' },
                                ]}
                                value={editStatus}
                                handleChange={(e) => setEditStatus(e.target.value)}
                                isLoading={false}
                            />
                        </div>
                        <div className="flex gap-2 justify-end mt-2">
                          <button 
                            onClick={updateTask} 
                            className="inline-flex items-center justify-center rounded-md bg-primary py-1.5 px-4 text-center font-medium text-white hover:bg-opacity-90 lg:px-4 xl:px-4"
                          >
                            Save
                          </button>
                          <button 
                            onClick={cancelEdit} 
                            className="inline-flex items-center justify-center rounded-md border border-stroke py-1.5 px-4 text-center font-medium text-black hover:bg-gray-100 dark:border-strokedark dark:text-white dark:hover:bg-meta-4"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-lg font-semibold text-black dark:text-white">{task.title}</h4>
                          <div className="flex gap-2 ml-4">
                            <button 
                              onClick={() => startEdit(task)} 
                              className="p-1.5 hover:bg-gray-200 rounded text-primary transition-colors dark:hover:bg-gray-700"
                              title="Edit"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                              </svg>
                            </button>
                            <button 
                              onClick={() => deleteTask(task.id)} 
                              className="p-1.5 hover:bg-red-100 rounded text-danger transition-colors dark:hover:bg-gray-700"
                              title="Delete"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-body mb-3">{task.description}</p>
                        <div className="flex gap-2 text-xs font-medium">
                            <span className={`px-2 py-1 rounded ${
                                task.priority === 'high' ? 'bg-red-100 text-red-700' :
                                task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-green-100 text-green-700'
                            }`}>
                                {task.priority ? task.priority.toUpperCase() : 'MEDIUM'}
                            </span>
                            <span className={`px-2 py-1 rounded ${
                                task.status === 'completed' ? 'bg-green-100 text-green-700' :
                                task.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                                'bg-gray-100 text-gray-700'
                            }`}>
                                {task.status ? task.status.replace('_', ' ').toUpperCase() : 'PENDING'}
                            </span>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
