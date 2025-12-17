import { format, isPast, isToday, isTomorrow } from 'date-fns'

const TaskCard = ({ task, userRole, onToggleComplete, onEdit, onDelete }) => {
  const dueDate = new Date(task.dueDate)
  const isOverdue = !task.isCompleted && isPast(dueDate) && !isToday(dueDate)
  const isDueSoon = !task.isCompleted && (isToday(dueDate) || isTomorrow(dueDate))

  const getDateLabel = () => {
    if (isToday(dueDate)) return 'Due Today'
    if (isTomorrow(dueDate)) return 'Due Tomorrow'
    if (isOverdue) return 'Overdue'
    return format(dueDate, 'MMM dd, yyyy')
  }

  const getDateColor = () => {
    if (isOverdue) return 'text-red-600 dark:text-red-400'
    if (isDueSoon) return 'text-orange-600 dark:text-orange-400'
    return 'text-gray-600 dark:text-gray-400'
  }

  return (
    <div
      className={`card transition-all duration-200 hover:shadow-lg ${
        task.isCompleted
          ? 'opacity-75 bg-gray-50 dark:bg-gray-800/50'
          : isOverdue
          ? 'border-l-4 border-red-500'
          : isDueSoon
          ? 'border-l-4 border-orange-500'
          : ''
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <h3
          className={`text-lg font-semibold ${
            task.isCompleted
              ? 'line-through text-gray-500 dark:text-gray-500'
              : 'text-gray-900 dark:text-gray-100'
          }`}
        >
          {task.title}
        </h3>
        {task.isCompleted && (
          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
            ✓ Completed
          </span>
        )}
      </div>

      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
        {task.description}
      </p>

      <div className="flex items-center justify-between mb-4">
        <span className={`text-sm font-medium ${getDateColor()}`}>
          📅 {getDateLabel()}
        </span>
      </div>

      {/* User Info (for ADMIN view) */}
      {userRole === 'ADMIN' && task.userId && (
        <div className="mb-4 p-2 bg-gray-100 dark:bg-gray-700 rounded text-xs">
          <span className="text-gray-600 dark:text-gray-400">
            Owner: {task.userId.name || task.userId.email || 'Unknown'}
          </span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-2">
        {userRole === 'USER' && (
          <>
            <button
              onClick={() => onToggleComplete(task._id)}
              className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-colors duration-200 ${
                task.isCompleted
                  ? 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100'
                  : 'bg-green-100 hover:bg-green-200 dark:bg-green-900 dark:hover:bg-green-800 text-green-800 dark:text-green-200'
              }`}
            >
              {task.isCompleted ? '↶ Undo' : '✓ Complete'}
            </button>
            <button
              onClick={() => onEdit(task)}
              className="flex-1 py-2 px-3 rounded-lg font-medium text-sm bg-primary-100 hover:bg-primary-200 dark:bg-primary-900 dark:hover:bg-primary-800 text-primary-800 dark:text-primary-200 transition-colors duration-200"
            >
              ✎ Edit
            </button>
          </>
        )}

        {userRole === 'ADMIN' && (
          <button
            onClick={() => onDelete(task._id)}
            className="w-full btn-danger text-sm py-2"
          >
            🗑️ Delete
          </button>
        )}
      </div>
    </div>
  )
}

export default TaskCard

