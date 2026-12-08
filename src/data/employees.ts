import type { Employee } from '@/types/employee'

export const employees: Employee[] = [
  {
    id: 'employee-001',
    citizenId: 'citizen-001',
    fullName: 'Анна Соколова',
    position: 'Специалист',
    department: 'Приём обращений',
    status: 'active',
  },
  {
    id: 'employee-002',
    fullName: 'Иван Петров',
    position: 'Ведущий специалист',
    department: 'Благоустройство',
    status: 'active',
  },
  {
    id: 'employee-003',
    fullName: 'Елена Смирнова',
    position: 'Специалист',
    department: 'Приём обращений',
    status: 'active',
  },
]