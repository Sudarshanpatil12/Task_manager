"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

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

interface TaskListProps {
  tasks: Task[]
  onSelectTask: (task: Task) => void
  onEditTask: (task: Task) => void
  onStatusChange: (id: string, status: "pending" | "completed") => void
  onPriorityChange: (id: string, priority: "high" | "medium" | "low") => void
}

const priorityColors = {
  high: "bg-red-500/10 border-red-500 text-red-400",
  medium: "bg-yellow-500/10 border-yellow-500 text-yellow-400",
  low: "bg-green-500/10 border-green-500 text-green-400",
}

const statusColors = {
  pending: "bg-blue-500/10 text-blue-400",
  completed: "bg-green-500/10 text-green-400",
}

export default function TaskList({ tasks, onSelectTask, onEditTask, onStatusChange, onPriorityChange }: TaskListProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  if (tasks.length === 0) {
    return (
      <Card className="border-slate-700 bg-slate-800 p-8 text-center">
        <p className="text-slate-400">No tasks found. Create one to get started!</p>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <Card
          key={task.id}
          onClick={() => onSelectTask(task)}
          className="border-slate-700 bg-slate-800 p-4 cursor-pointer hover:bg-slate-750 transition-colors"
        >
          <div className="flex items-start gap-3">
            <Checkbox
              checked={task.status === "completed"}
              onChange={(e) => {
                e.stopPropagation()
                onStatusChange(task.id, task.status === "completed" ? "pending" : "completed")
              }}
              className="mt-1"
            />
            <div className="flex-1 min-w-0">
              <h3
                className={`font-medium ${task.status === "completed" ? "line-through text-slate-500" : "text-white"}`}
              >
                {task.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1">{task.description}</p>
              <div className="flex items-center gap-2 mt-3 flex-wrap">
                <span className={`text-xs px-2 py-1 rounded border ${priorityColors[task.priority]}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </span>
                <span className={`text-xs px-2 py-1 rounded ${statusColors[task.status]}`}>
                  {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                </span>
                <span className="text-xs text-slate-400">📅 {formatDate(task.dueDate)}</span>
              </div>
            </div>
            <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
              <Button
                onClick={() => onEditTask(task)}
                size="sm"
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                Edit
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
