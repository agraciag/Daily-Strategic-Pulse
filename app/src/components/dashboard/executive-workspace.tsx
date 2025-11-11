'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { AgendaItem, ExecutiveTask, EmailPreview } from '@/types'
import { Calendar, CheckSquare, Mail, Clock, Users, MapPin, Circle } from 'lucide-react'
import { formatDate } from '@/lib/utils'

// Mock data
const mockAgenda: AgendaItem[] = [
  {
    id: '1',
    time: '09:00',
    title: 'Revisión de estrategia Q1',
    attendees: ['CFO', 'COO', 'Head of Strategy'],
    location: 'Sala de Juntas Principal',
  },
  {
    id: '2',
    time: '11:30',
    title: 'Call con inversionistas institucionales',
    attendees: ['Equipo de IR'],
    location: 'Virtual - Zoom',
  },
  {
    id: '3',
    time: '14:00',
    title: 'Almuerzo ejecutivo con cliente clave',
    location: 'Restaurant Corporativo',
  },
  {
    id: '4',
    time: '16:00',
    title: 'Revisión de KPIs mensuales',
    attendees: ['Heads of Department'],
    location: 'Sala de Juntas B',
  },
]

const mockTasks: ExecutiveTask[] = [
  {
    id: '1',
    title: 'Aprobar presupuesto Q2 para expansión LATAM',
    priority: 'high',
    completed: false,
  },
  {
    id: '2',
    title: 'Revisar propuesta de adquisición Tech Startup',
    priority: 'high',
    completed: false,
  },
  {
    id: '3',
    title: 'Firma de contratos con proveedores estratégicos',
    priority: 'medium',
    completed: false,
  },
  {
    id: '4',
    title: 'Preparar presentación Junta Directiva',
    time: 'Viernes',
    priority: 'medium',
    completed: false,
  },
  {
    id: '5',
    title: 'Llamada con equipo de Compliance - nuevas regulaciones',
    priority: 'low',
    completed: true,
  },
]

const mockEmails: EmailPreview[] = [
  {
    id: '1',
    from: 'CFO - María González',
    subject: 'Proyecciones financieras Q2 - Revisión urgente',
    timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 min ago
    unread: true,
  },
  {
    id: '2',
    from: 'Legal - Juan Martínez',
    subject: 'Actualización: Due diligence Tech Acquisition',
    timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 min ago
    unread: true,
  },
  {
    id: '3',
    from: 'Board Secretary',
    subject: 'Agenda confirmada Junta Directiva - 15 Feb',
    timestamp: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
    unread: false,
  },
]

const priorityColors = {
  high: 'text-red-600 dark:text-red-400',
  medium: 'text-yellow-600 dark:text-yellow-400',
  low: 'text-blue-600 dark:text-blue-400',
}

const priorityLabels = {
  high: 'Alta',
  medium: 'Media',
  low: 'Baja',
}

function AgendaList() {
  return (
    <ScrollArea className="h-64">
      <div className="space-y-3 pr-4">
        {mockAgenda.map((item) => (
          <div
            key={item.id}
            className="p-3 border rounded-lg hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-pulse-teal/10 text-pulse-teal flex-shrink-0">
                <span className="text-sm font-bold">{item.time}</span>
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="text-sm font-semibold">{item.title}</h4>
                {item.attendees && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" />
                    <span>{item.attendees.join(', ')}</span>
                  </div>
                )}
                {item.location && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{item.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

function TaskList() {
  const [tasks, setTasks] = useState(mockTasks)

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  return (
    <ScrollArea className="h-64">
      <div className="space-y-2 pr-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`p-3 border rounded-lg hover:bg-secondary/50 transition-colors ${
              task.completed ? 'opacity-50' : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <button
                onClick={() => toggleTask(task.id)}
                className="mt-0.5 flex-shrink-0"
              >
                {task.completed ? (
                  <CheckSquare className="w-5 h-5 text-pulse-teal" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground" />
                )}
              </button>
              <div className="flex-1 space-y-1">
                <h4 className={`text-sm ${task.completed ? 'line-through' : 'font-medium'}`}>
                  {task.title}
                </h4>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={`text-xs ${priorityColors[task.priority]}`}
                  >
                    {priorityLabels[task.priority]}
                  </Badge>
                  {task.time && (
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {task.time}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

function EmailList() {
  return (
    <ScrollArea className="h-64">
      <div className="space-y-2 pr-4">
        {mockEmails.map((email) => (
          <div
            key={email.id}
            className={`p-3 border rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer ${
              email.unread ? 'bg-pulse-teal/5 border-pulse-teal/20' : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`mt-1 ${email.unread ? 'text-pulse-teal' : 'text-muted-foreground'}`}>
                <Mail className="w-4 h-4" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className={`text-sm ${email.unread ? 'font-semibold' : 'font-medium'}`}>
                    {email.from}
                  </h4>
                  {email.unread && (
                    <Badge className="bg-pulse-teal text-white text-xs">Nuevo</Badge>
                  )}
                </div>
                <p className="text-sm text-foreground">{email.subject}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDate(email.timestamp, 'time')}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

export function ExecutiveWorkspace() {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg">Executive Workspace</CardTitle>
        <CardDescription className="text-xs">
          Vista rápida de agenda, tareas y comunicaciones
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="agenda" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="agenda" className="text-xs">
              <Calendar className="w-3 h-3 mr-1" />
              Agenda
            </TabsTrigger>
            <TabsTrigger value="tasks" className="text-xs">
              <CheckSquare className="w-3 h-3 mr-1" />
              Tareas
            </TabsTrigger>
            <TabsTrigger value="emails" className="text-xs">
              <Mail className="w-3 h-3 mr-1" />
              Correos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="agenda" className="mt-4">
            <AgendaList />
          </TabsContent>

          <TabsContent value="tasks" className="mt-4">
            <TaskList />
          </TabsContent>

          <TabsContent value="emails" className="mt-4">
            <EmailList />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
