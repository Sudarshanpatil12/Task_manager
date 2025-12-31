"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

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

interface TaskDetailsProps {
  task: Task
  onEdit: () => void
  onDelete: () => void
  onClose: () => void
}

export default function TaskDetails({ task, onEdit, onDelete, onClose }: TaskDetailsProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  const priorityColors = {
    high: "bg-red-500/20 text-red-300 border-red-500",
    medium: "bg-yellow-500/20 text-yellow-300 border-yellow-500",
    low: "bg-green-500/20 text-green-300 border-green-500",
  }

  return (
    <Card className="border-slate-700 bg-slate-800 sticky top-8">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-white line-clamp-2">{task.title}</CardTitle>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-xl">
            ✕
          </button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-slate-400 mb-2">Description</h4>
          <p className="text-white text-sm">{task.description || "No description"}</p>
        </div>

        <div className="space-y-2">
          <div>
            <h4 className="text-sm font-medium text-slate-400">Priority</h4>
            <span className={`inline-block text-xs px-3 py-1 rounded border mt-1 ${priorityColors[task.priority]}`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
          </div>

          <div>
            <h4 className="text-sm font-medium text-slate-400">Status</h4>
            <span
              className={`inline-block text-xs px-3 py-1 rounded mt-1 ${
                task.status === "completed" ? "bg-green-500/20 text-green-300" : "bg-blue-500/20 text-blue-300"
              }`}
            >
              {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
            </span>
          </div>

          <div>
            <h4 className="text-sm font-medium text-slate-400">Due Date</h4>
            <p className="text-white text-sm mt-1">{formatDate(task.dueDate)}</p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-slate-400">Created</h4>
            <p className="text-white text-sm mt-1">{formatDate(task.createdAt)}</p>
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t border-slate-700">
          <Button onClick={onEdit} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
            Edit Task
          </Button>
          <Button
            onClick={onDelete}
            variant="outline"
            className="w-full border-red-500 text-red-400 hover:bg-red-500/10 bg-transparent"
          >
            Delete Task
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
