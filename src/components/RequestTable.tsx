import { useMemo } from 'react'
import type { ServiceRequest } from '@/types/request'
import type { Citizen } from '@/types/citizen'
import { REQUEST_STATUS_LABELS, REQUEST_PRIORITY_LABELS } from '@/constants/request'
import { getColorByString } from '@/utils/getColorByString'
import type { Employee } from '@/types/employee'

interface RequestTableProps {
    requests: ServiceRequest[]
    citizenItems: Citizen[]
    employeesItems: Employee[] | null
    
    onSelectRequest: (requestId: string) => void
}

export function RequestTable({
    requests,
    citizenItems,
    employeesItems,
    onSelectRequest,
}: RequestTableProps) {
    const citizensMap = useMemo(
        () => new Map(citizenItems.map((citizen) => [citizen.id, citizen])),
        [citizenItems],
    )

    const employeesMap = useMemo(
        () => new Map(employeesItems?.map((employee) => [employee.id, employee])),
        [],
    )

    if (requests.length === 0) {
        return (
        <div className="empty-state">
            <h2>Ничего не найдено</h2>
            <p>Измените поисковый запрос или параметры фильтров.</p>
        </div>
        )
    }

    return (
    <div className="table-wrapper">
        <table className="citizen-table">
            <thead>
            <tr>
                <th scope="col">Обращение</th>
                <th scope="col">Заявитель</th>
                <th scope="col">Исполнитель</th>
                <th scope="col">Приоритет</th>
                <th scope="col">Статус</th>
            </tr>
            </thead>

            <tbody>
            {requests.map((request) => {
                const citizen = citizensMap.get(request.citizenId)
                const assignee = request.assigneeEmployeeId
                    ? employeesMap.get(request.assigneeEmployeeId)
                    : undefined

                const citizenColor = getColorByString(assignee?.id || 'random')

                const citizenName = citizen
                    ? [
                        citizen.lastName,
                        citizen.firstName,
                        ].filter(Boolean).join(' ')
                    : 'Гражданин не найден'

                const nameChars = citizen
                    ? [
                        citizen.lastName.slice(0,1),
                        citizen.firstName.slice(0,1)
                        ].filter(Boolean).join('')
                    : ' '

                return (
                <tr key={request.id}>
                    <td>
                    <button
                        className="request-select-button"
                        type="button"
                        onClick={() => onSelectRequest(request.id)}
                    >
                        <strong>{request.subject}</strong>
                        <span>{request.number} {request.category}</span>
                    </button>
                    </td>

                    <td>
                        <div className='round-name-wrapper'>
                            <span
                                style={{
                                    backgroundColor: citizenColor,
                                    color: '#fff',
                                }}
                                className="rounded-full"
                            >
                                {nameChars}
                            </span>
                            <span>{citizenName}</span>
                        </div>
                    </td>
                    <td>
                        <span>{assignee?.fullName ?? 'Не назначен'}</span>
                    </td>
                    <td>{REQUEST_PRIORITY_LABELS[request.priority]}</td>
                    <td >
                        <span className={`status-indicator status-indicator--${request.status}`}>
                            {REQUEST_STATUS_LABELS[request.status]}
                        </span>
                    </td>
                </tr>
                )
            })}
            </tbody>
        </table>
    </div>
  )
}