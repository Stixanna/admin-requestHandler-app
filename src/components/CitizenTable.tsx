import type { Citizen } from '@/types/citizen'
import { getColorByString } from '@/utils/getColorByString'

interface CitizenTableProps {
    citizens: Citizen[]
    onSelectCitizen: (citizenId: string) => void
}


export function CitizenTable({
    citizens,
    onSelectCitizen,
}: CitizenTableProps) {
    if (citizens.length === 0) {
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
                <th scope="col">ФИО</th>
                <th scope="col">Дата рождения</th>
                <th scope="col">Регион</th>
                <th scope="col">Город</th>
            </tr>
            </thead>

            <tbody>
            {citizens.map((citizen) => {
                const fullName = [
                    citizen.lastName,
                    citizen.firstName,
                ]
                .filter(Boolean)
                .join(' ') || 'Имя не указано'

                const nameChars = citizen
                    ? [
                        citizen.lastName.slice(0,1),
                        citizen.firstName.slice(0,1)
                        ].filter(Boolean).join('')
                    : ' '

                const citizenColor = getColorByString(citizen?.id || 'random')

                return (
                <tr key={citizen.id}>
                    <td>
                    <button
                        className="citizen-name-button round-name-wrapper"
                        type="button"
                        onClick={() => onSelectCitizen(citizen.id)}
                    >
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
                        </div>
                        {fullName}
                    </button>
                    </td>
                    <td>{citizen.birthDate.split('-').reverse().join('.')}</td>
                    <td>{citizen.address.region}</td>
                    <td>{citizen.address.city}</td>
                </tr>
                )
            })}
            </tbody>
        </table>
        </div>
    )
}