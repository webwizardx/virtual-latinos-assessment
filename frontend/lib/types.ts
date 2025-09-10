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
  phone?: string
  resume_url?: string
  cover_letter?: string
  status: "pending" | "reviewed" | "accepted" | "rejected"
  created_at: string
  updated_at: string
  pivot: {
    job_post_id: number
    applicant_id: number
    applied_at: string
    created_at: string
    updated_at: string
  }
}

export interface JobPost {
  id: number
  title: string
  description: string
  department: string
  is_active: boolean
  created_at: string
  updated_at: string
  status: "Active" | "Inactive"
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
