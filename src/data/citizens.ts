import type { Citizen } from '@/types/citizen'

export const citizens: Citizen[] = [
  {
    id: 'citizen-001',
    firstName: 'Анна',
    lastName: 'Соколова',
    middleName: 'Игоревна',
    birthDate: '1992-04-18',
    gender: 'female',
    citizenship: 'Российская Федерация',
    status: 'active',
    address: {
      region: 'Московская область',
      city: 'Химки',
      street: 'Парковая',
      building: '12',
      apartment: '45',
      postalCode: '141400',
    },
    contacts: {
      phone: '+7 000 000-00-01',
      email: 'anna.sokolova@example.test',
      preferredMethod: 'email',
    },
    familyMembers: [
      {
        id: 'family-001',
        fullName: 'Алексей Соколов',
        relationship: 'spouse',
        birthDate: '1990-09-02',
      },
    ],
    education: [
      {
        id: 'education-001',
        institution: 'Городской университет',
        specialty: 'Экономика',
        level: 'Высшее',
        graduationYear: 2014,
      },
    ],
    employment: [
      {
        id: 'employment-001',
        organization: 'ООО «Пример»',
        position: 'Специалист',
        status: 'current',
        startDate: '2018-06-01',
      },
    ],
    createdAt: '2024-01-15',
    updatedAt: '2025-03-10',
  },
  {
    id: 'citizen-002',
    firstName: 'Михаил',
    lastName: 'Орлов',
    middleName: 'Сергеевич',
    birthDate: '1985-11-07',
    gender: 'male',
    citizenship: 'Российская Федерация',
    status: 'under_review',
    address: {
      region: 'Ленинградская область',
      city: 'Всеволожск',
      street: 'Центральная',
      building: '8',
    },
    contacts: {
      phone: '+7 000 000-00-02',
      preferredMethod: 'phone',
    },
    familyMembers: [],
    education: [],
    employment: [
      {
        id: 'employment-002',
        organization: 'АО «Демо»',
        position: 'Инженер',
        status: 'previous',
        startDate: '2012-02-01',
        endDate: '2022-08-31',
      },
    ],
    createdAt: '2023-08-02',
    updatedAt: '2025-02-21',
  },
  {
    id: 'citizen-003',
    firstName: 'Мария',
    lastName: 'Ким',
    birthDate: '2001-02-23',
    gender: 'female',
    citizenship: 'Российская Федерация',
    status: 'active',
    address: {
      region: 'Свердловская область',
      city: 'Екатеринбург',
    },
    contacts: {
      email: 'maria.kim@example.test',
      preferredMethod: 'email',
    },
    familyMembers: [
      {
        id: 'family-002',
        fullName: 'Ольга Ким',
        relationship: 'parent',
      },
    ],
    education: [
      {
        id: 'education-002',
        institution: 'Технический колледж',
        specialty: 'Информационные системы',
        level: 'Среднее профессиональное',
      },
    ],
    employment: [],
    createdAt: '2025-01-09',
    updatedAt: '2025-01-09',
  },
]