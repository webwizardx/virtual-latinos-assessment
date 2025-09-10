import type { JobPost, JobPostResponse, CreateJobRequest, Applicant } from "../types"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

export interface JobPostsApiResponse {
  message: string
  data: JobPost[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export interface JobPostApiResponse {
  message: string
  data: JobPost
}

export interface ApplicantsApiResponse {
  message: string
  data: Applicant[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

class JobPostsApiService {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem("auth_token")
    return {
      "Content-Type": "application/json",
      "Accept": "application/json",
      ...(token && { "Authorization": `Bearer ${token}` }),
    }
  }

  async getJobPosts(
    page: number = 1,
    perPage: number = 15,
    search?: string,
    department?: string,
    status?: string
  ): Promise<JobPostsApiResponse> {
    const params = new URLSearchParams({
      page: page.toString(),
      per_page: perPage.toString(),
    })

    if (search) params.append("search", search)
    if (department && department !== "all") params.append("department", department)
    if (status && status !== "all") params.append("is_active", status)

    const response = await fetch(`${API_BASE_URL}/job-posts?${params}`, {
      method: "GET",
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch job posts: ${response.statusText}`)
    }

    return response.json()
  }

  async getJobPost(id: number): Promise<JobPostApiResponse> {
    const response = await fetch(`${API_BASE_URL}/job-posts/${id}`, {
      method: "GET",
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch job post: ${response.statusText}`)
    }

    return response.json()
  }

  async createJobPost(data: CreateJobRequest): Promise<JobPostApiResponse> {
    const response = await fetch(`${API_BASE_URL}/job-posts`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || `Failed to create job post: ${response.statusText}`)
    }

    return response.json()
  }

  async updateJobPost(id: number, data: Partial<CreateJobRequest>): Promise<JobPostApiResponse> {
    const response = await fetch(`${API_BASE_URL}/job-posts/${id}`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || `Failed to update job post: ${response.statusText}`)
    }

    return response.json()
  }

  async deleteJobPost(id: number): Promise<JobPostApiResponse> {
    const response = await fetch(`${API_BASE_URL}/job-posts/${id}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || `Failed to delete job post: ${response.statusText}`)
    }

    return response.json()
  }

  async getJobPostApplicants(
    jobId: number,
    page: number = 1,
    perPage: number = 15
  ): Promise<ApplicantsApiResponse> {
    const params = new URLSearchParams({
      page: page.toString(),
      per_page: perPage.toString(),
    })

    const response = await fetch(`${API_BASE_URL}/job-posts/${jobId}/applicants?${params}`, {
      method: "GET",
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch applicants: ${response.statusText}`)
    }

    return response.json()
  }
}

export const jobPostsApi = new JobPostsApiService()
