import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import TaskForm from '../components/TaskForm'
import TaskCard from '../components/TaskCard'

const Dashboard = () => {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [filter, setFilter] = useState('all') // all, completed, pending, overdue

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const response = await api.get('/tasks')
      setTasks(response.data)
    } catch (error) {
      console.error('Failed to fetch tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTask = async (taskData) => {
    try {
      await api.post('/tasks', taskData)
      setShowForm(false)
      fetchTasks()
    } catch (error) {
      console.error('Failed to create task:', error)
      throw error
    }
  }

  const handleUpdateTask = async (id, taskData) => {
    try {
      await api.patch(`/tasks/${id}`, taskData)
      setEditingTask(null)
      fetchTasks()
    } catch (error) {
      console.error('Failed to update task:', error)
      throw error
    }
  }

  const handleToggleComplete = async (id) => {
    try {
      await api.patch(`/tasks/${id}/toggle`)
      fetchTasks()
    } catch (error) {
      console.error('Failed to toggle task:', error)
    }
  }

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`)
        fetchTasks()
      } catch (error) {
        console.error('Failed to delete task:', error)
      }
    }
  }

  const getFilteredTasks = () => {
    const now = new Date()
    
    switch (filter) {
      case 'completed':
        return tasks.filter(task => task.isCompleted)
      case 'pending':
        return tasks.filter(task => !task.isCompleted)
      case 'overdue':
        return tasks.filter(task => !task.isCompleted && new Date(task.dueDate) < now)
      default:
        return tasks
    }
  }

  const filteredTasks = getFilteredTasks()

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {user.role === 'ADMIN' ? 'All Tasks' : 'My Tasks'}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {user.role === 'ADMIN' 
                ? 'View and manage all user tasks' 
                : 'Create and manage your tasks'}
            </p>
          </div>
          
          {user.role === 'USER' && (
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary"
            >
              + Create Task
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 border-b border-gray-200 dark:border-gray-700">
          {['all', 'pending', 'completed', 'overdue'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-4 py-2 font-medium capitalize transition-colors duration-200 ${
                filter === filterType
                  ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              {filterType}
            </button>
          ))}
        </div>
      </div>

      {/* Task Form Modal */}
      {(showForm || editingTask) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">
              {editingTask ? 'Edit Task' : 'Create New Task'}
            </h3>
            <TaskForm
              task={editingTask}
              onSubmit={editingTask ? (data) => handleUpdateTask(editingTask._id, data) : handleCreateTask}
              onCancel={() => {
                setShowForm(false)
                setEditingTask(null)
              }}
            />
          </div>
        </div>
      )}

      {/* Tasks Grid */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            {filter === 'all' 
              ? 'No tasks yet. Create your first task!' 
              : `No ${filter} tasks.`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              userRole={user.role}
              onToggleComplete={handleToggleComplete}
              onEdit={setEditingTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard

