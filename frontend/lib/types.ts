// TypeScript interfaces for API responses
export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  is_admin: boolean
  email_verified_at?: string | null
  created_at?: string
  updated_at?: string
}

export interface LoginResponse {
  message: string
  access_token: string
  user: User
}

export interface Applicant {
  id: number
  first_name: string
  last_name: string
  email: string
  status: "new" | "reviewed" | "interviewed" | "rejected" | "hired"
  pivot: {
    applied_at: string
  }
}

export interface JobPost {
  id: number
  title: string
  description: string
  department: "Engineering" | "Marketing" | "Sales" | "HR" | "Product" | "Operations"
  is_active: boolean
  created_at: string
  applicants?: Applicant[]
}

export interface JobPostResponse {
  data: JobPost[]
  meta: {
    current_page: number
    last_page: number
    total: number
    per_page: number
  }
}

export interface CreateJobRequest {
  title: string
  description: string
  department: string
  is_active: boolean
}
