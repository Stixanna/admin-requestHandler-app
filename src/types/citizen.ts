export type CitizenStatus = 'active' | 'under_review' | 'archived'

export type Gender = 'female' | 'male' | 'not_specified'

export interface CitizenAddress {
  region: string
  city: string
  street?: string
  building?: string
  apartment?: string
  postalCode?: string
}

export interface CitizenContacts {
  phone?: string
  email?: string
  preferredMethod: 'phone' | 'email' | 'in_person'
}

export interface FamilyMember {
  id: string
  fullName: string
  relationship: 'spouse' | 'child' | 'parent' | 'other'
  birthDate?: string
}

export interface EducationRecord {
  id: string
  institution: string
  specialty: string
  level: string
  graduationYear?: number
}

export interface EmploymentRecord {
  id: string
  organization: string
  position: string
  status: 'current' | 'previous'
  startDate?: string
  endDate?: string
}

export interface Citizen {
  id: string
  firstName: string
  lastName: string
  middleName?: string
  birthDate: string
  gender: Gender
  citizenship: string
  status: CitizenStatus
  address: CitizenAddress
  contacts: CitizenContacts
  familyMembers: FamilyMember[]
  education: EducationRecord[]
  employment: EmploymentRecord[]
  createdAt: string
  updatedAt: string
}