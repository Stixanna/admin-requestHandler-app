export type EmployeeStatus = 'active' | 'inactive'

export interface Employee {
  id: string
  citizenId?: string
  fullName: string
  position: string
  department: string
  status: EmployeeStatus
}