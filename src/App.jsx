import { useEffect, useMemo, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'pocket-tasks-v1'

const initialTasks = [
  {
    id: 'task-001',
    title: 'PWA benchmark environmentを確認する',
    completed: true,
    priority: 'high',
    createdAt: '2026-08-13T03:30:00+09:00',
  },
  {
    id: 'task-002',
    title: 'Pocket Tasksの初期状態を確認する',
    completed: false,
    priority: 'medium',
    createdAt: '2026-08-13T03:35:00+09:00',
  },
  {
    id: 'task-003',
    title: '各AI向けworkspaceを作成する',
    completed: false,
    priority: 'low',
    createdAt: '2026-08-13T03:40:00+09:00',
  },
]

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialTasks
  } catch {
    return initialTasks
  }
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const filteredTasks = useMemo(() => {
    if (filter === 'active') {
      return tasks.filter((task) => !task.completed)
    }

    if (filter === 'completed') {
      return tasks.filter((task) => task.completed)
    }

    return tasks
  }, [tasks, filter])

  const remainingCount = tasks.filter((task) => !task.completed).length

  const addTask = (event) => {
    event.preventDefault()

    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      return
    }

    setTasks((currentTasks) => [
      {
        id: crypto.randomUUID(),
        title: trimmedTitle,
        completed: false,
        priority,
        createdAt: new Date().toISOString(),
      },
      ...currentTasks,
    ])

    setTitle('')
    setPriority('medium')
  }

  const toggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task,
      ),
    )
  }

  const removeTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id),
    )
  }

  const clearCompleted = () => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => !task.completed),
    )
  }

  return (
    <div className="app-shell">
      <main className="task-app">
        <header className="app-header">
          <div>
            <p className="eyebrow">Synthetic benchmark application</p>
            <h1>Pocket Tasks</h1>
            <p className="intro">
              A small local-first task manager created only for AI benchmarking.
            </p>
          </div>

          <div className="status-card" aria-label="Task summary">
            <span>Remaining</span>
            <strong>{remainingCount}</strong>
          </div>
        </header>

        <section className="task-panel">
          <form className="task-form" onSubmit={addTask}>
            <label className="input-group">
              <span>New task</span>
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="What needs to be done?"
                maxLength={120}
              />
            </label>

            <label className="input-group priority-group">
              <span>Priority</span>
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </label>

            <button className="primary-button" type="submit">
              Add task
            </button>
          </form>

          <div className="toolbar">
            <div className="filters" aria-label="Task filters">
              {['all', 'active', 'completed'].map((value) => (
                <button
                  className={filter === value ? 'filter-button active' : 'filter-button'}
                  key={value}
                  onClick={() => setFilter(value)}
                  type="button"
                >
                  {value}
                </button>
              ))}
            </div>

            <button
              className="text-button"
              type="button"
              onClick={clearCompleted}
            >
              Clear completed
            </button>
          </div>

          <ul className="task-list">
            {filteredTasks.length === 0 ? (
              <li className="empty-state">No tasks in this view.</li>
            ) : (
              filteredTasks.map((task) => (
                <li
                  className={task.completed ? 'task-item completed' : 'task-item'}
                  key={task.id}
                >
                  <label className="task-main">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />

                    <span className="task-copy">
                      <span className="task-title">{task.title}</span>
                      <span className={`priority priority-${task.priority}`}>
                        {task.priority}
                      </span>
                    </span>
                  </label>

                  <button
                    className="delete-button"
                    type="button"
                    aria-label={`Delete ${task.title}`}
                    onClick={() => removeTask(task.id)}
                  >
                    Delete
                  </button>
                </li>
              ))
            )}
          </ul>
        </section>

        <footer className="app-footer">
          <span>Local storage only</span>
          <span>No real user data</span>
        </footer>
      </main>
    </div>
  )
}

export default App
