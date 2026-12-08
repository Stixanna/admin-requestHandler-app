export type RequestStatus =
  | 'new'
  | 'in_progress'
  | 'resolved'
  | 'rejected'

export type RequestPriority = 'low' | 'normal' | 'high' | 'urgent'

export interface ServiceRequest {
  id: string
  number: string
  citizenId: string
  category: string
  subject: string
  description: string
  status: RequestStatus
  priority: RequestPriority
  assigneeEmployeeId?: string
  createdAt: string
  updatedAt: string
  dueAt?: string
}

export interface RequestHistoryEntry {
  id: string
  requestId: string
  changedByEmployeeId: string
  changedAt: string
  comment: string
  previousStatus?: RequestStatus
  newStatus: RequestStatus
}