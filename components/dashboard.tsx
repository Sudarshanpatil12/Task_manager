"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import TaskForm from "./task-form"
import TaskList from "./task-list"
import TaskDetails from "./task-details"

interface Task {
  id: string
  userId: string
  title: string
  description: string
  dueDate: string
  priority: "high" | "medium" | "low"
  status: "pending" | "completed"
  createdAt: string
}

interface DashboardProps {
  user: { id: string; username: string }
  onLogout: () => void
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "completed">("all")
  const [sortBy, setSortBy] = useState<"dueDate" | "priority">("dueDate")

  const tasksPerPage = 5

  useEffect(() => {
    loadTasks()
  }, [user.id])

  const loadTasks = () => {
    const allTasks = JSON.parse(localStorage.getItem("tasks") || "[]")
    const userTasks = allTasks.filter((task: Task) => task.userId === user.id)
    setTasks(userTasks)
  }

  const saveTasks = (newTasks: Task[]) => {
    const allTasks = JSON.parse(localStorage.getItem("tasks") || "[]")
    const otherUsersTasks = allTasks.filter((task: Task) => task.userId !== user.id)
    localStorage.setItem("tasks", JSON.stringify([...otherUsersTasks, ...newTasks]))
    setTasks(newTasks)
  }

  const handleAddTask = (taskData: Omit<Task, "id" | "userId" | "createdAt">) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      userId: user.id,
      createdAt: new Date().toISOString(),
    }
    saveTasks([...tasks, newTask])
    setShowForm(false)
    setEditingTask(null)
  }

  const handleEditTask = (taskData: Omit<Task, "id" | "userId" | "createdAt">) => {
    if (editingTask) {
      const updated = tasks.map((t) => (t.id === editingTask.id ? { ...t, ...taskData } : t))
      saveTasks(updated)
      setEditingTask(null)
      setShowForm(false)
      setSelectedTask(null)
    }
  }

  const handleDeleteTask = (id: string) => {
    if (confirm("Are you sure you want to delete this task?")) {
      saveTasks(tasks.filter((t) => t.id !== id))
      setSelectedTask(null)
    }
  }

  const handleStatusChange = (id: string, status: "pending" | "completed") => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, status } : t))
    saveTasks(updated)
  }

  const handlePriorityChange = (id: string, priority: "high" | "medium" | "low") => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, priority } : t))
    saveTasks(updated)
  }

  // Filter and sort tasks
  let filteredTasks = tasks.filter((t) => (filterStatus === "all" ? true : t.status === filterStatus))

  filteredTasks = filteredTasks.sort((a, b) => {
    if (sortBy === "dueDate") {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    }
    const priorityOrder = { high: 0, medium: 1, low: 2 }
    return priorityOrder[a.priority] - priorityOrder[b.priority]
  })

  // Pagination
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage)
  const paginatedTasks = filteredTasks.slice((currentPage - 1) * tasksPerPage, currentPage * tasksPerPage)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="border-b border-slate-700 bg-slate-800/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Task Manager</h1>
            <p className="text-slate-400 mt-1">Welcome, {user.username}</p>
          </div>
          <Button
            onClick={onLogout}
            variant="outline"
            className="border-slate-600 text-white hover:bg-slate-700 bg-transparent"
          >
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left side - Form and List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create/Edit Task Form */}
            {(showForm || editingTask) && (
              <TaskForm
                onSubmit={editingTask ? handleEditTask : handleAddTask}
                onCancel={() => {
                  setShowForm(false)
                  setEditingTask(null)
                }}
                initialTask={editingTask || undefined}
              />
            )}

            {!showForm && !editingTask && (
              <Button onClick={() => setShowForm(true)} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                + New Task
              </Button>
            )}

            {/* Filters and Sorting */}
            <div className="flex flex-col sm:flex-row gap-2 bg-slate-800 p-4 rounded-lg border border-slate-700">
              <div className="flex gap-2 flex-1">
                <Button
                  onClick={() => setFilterStatus("all")}
                  variant={filterStatus === "all" ? "default" : "outline"}
                  size="sm"
                  className={filterStatus === "all" ? "bg-blue-600 text-white" : "border-slate-600 text-slate-300"}
                >
                  All
                </Button>
                <Button
                  onClick={() => setFilterStatus("pending")}
                  variant={filterStatus === "pending" ? "default" : "outline"}
                  size="sm"
                  className={
                    filterStatus === "pending" ? "bg-yellow-600 text-white" : "border-slate-600 text-slate-300"
                  }
                >
                  Pending
                </Button>
                <Button
                  onClick={() => setFilterStatus("completed")}
                  variant={filterStatus === "completed" ? "default" : "outline"}
                  size="sm"
                  className={
                    filterStatus === "completed" ? "bg-green-600 text-white" : "border-slate-600 text-slate-300"
                  }
                >
                  Completed
                </Button>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "dueDate" | "priority")}
                className="px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white text-sm"
              >
                <option value="dueDate">Sort by Due Date</option>
                <option value="priority">Sort by Priority</option>
              </select>
            </div>

            {/* Task List */}
            <TaskList
              tasks={paginatedTasks}
              onSelectTask={setSelectedTask}
              onEditTask={(task) => {
                setEditingTask(task)
                setShowForm(true)
              }}
              onStatusChange={handleStatusChange}
              onPriorityChange={handlePriorityChange}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between bg-slate-800 p-4 rounded-lg border border-slate-700">
                <span className="text-slate-300 text-sm">
                  Page {currentPage} of {totalPages}
                </span>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    variant="outline"
                    size="sm"
                    className="border-slate-600 text-slate-300 disabled:opacity-50"
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    variant="outline"
                    size="sm"
                    className="border-slate-600 text-slate-300 disabled:opacity-50"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right side - Task Details */}
          {selectedTask && (
            <TaskDetails
              task={selectedTask}
              onEdit={() => {
                setEditingTask(selectedTask)
                setShowForm(true)
              }}
              onDelete={() => handleDeleteTask(selectedTask.id)}
              onClose={() => setSelectedTask(null)}
            />
          )}
        </div>
      </main>
    </div>
  )
}
