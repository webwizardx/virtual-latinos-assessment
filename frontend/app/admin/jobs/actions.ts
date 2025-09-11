'use server';

import { cookies } from 'next/headers';
import type { JobPost, CreateJobRequest, Applicant } from '@/lib/types';
import { cleanObject, getURLSearchParamsByObject } from '@/lib/utils';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface JobPostsApiResponse {
  message: string;
  data: JobPost[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

interface JobPostApiResponse {
  message: string;
  data: JobPost;
}

interface ApplicantsApiResponse {
  message: string;
  data: Applicant[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface GetJobPostsQuery {
  page?: number;
  perPage?: number;
  search?: string;
  department?: string;
  is_active?: string;
}

function getAuthHeaders(): HeadersInit {
  const cookieStore = cookies();
  const token = cookieStore.get('auth_token')?.value;

  return {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

export async function getJobPosts(query: GetJobPostsQuery): Promise<JobPostsApiResponse> {
  if (query?.department === 'all') {
    delete query.department;
  }
  if (query?.is_active === 'all') {
    delete query.is_active;
  }
  const cleanedQuery = cleanObject(query);
  const params = getURLSearchParamsByObject(cleanedQuery);
  const url = new URL(`${API_BASE_URL}/job-posts`);
  url.search = params.toString();

  const response = await fetch(url, {
    method: 'GET',
    headers: getAuthHeaders(),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch job posts: ${response.statusText}`);
  }

  return response.json();
}

export async function getJobPost(id: number): Promise<JobPostApiResponse> {
  const url = new URL(`${API_BASE_URL}/job-posts/${id}`);
  const response = await fetch(url, {
    method: 'GET',
    headers: getAuthHeaders(),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch job post: ${response.statusText}`);
  }

  return response.json();
}

export async function createJobPost(data: CreateJobRequest): Promise<JobPostApiResponse> {
  const url = new URL(`${API_BASE_URL}/job-posts`);
  const response = await fetch(url, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || `Failed to create job post: ${response.statusText}`);
  }

  return response.json();
}

export async function updateJobPost(id: number, data: Partial<CreateJobRequest>): Promise<JobPostApiResponse> {
  const url = new URL(`${API_BASE_URL}/job-posts/${id}`);
  const response = await fetch(url, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || `Failed to update job post: ${response.statusText}`);
  }

  return response.json();
}

export async function deleteJobPost(id: number): Promise<JobPostApiResponse> {
  const url = new URL(`${API_BASE_URL}/job-posts/${id}`);
  const response = await fetch(url, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || `Failed to delete job post: ${response.statusText}`);
  }

  return response.json();
}

export async function getJobPostApplicants(jobId: number): Promise<ApplicantsApiResponse> {
  const url = new URL(`${API_BASE_URL}/job-posts/${jobId}/applicants`);
  const params = new URLSearchParams({
    page: '1',
    per_page: '100',
  });
  url.search = params.toString();

  const response = await fetch(url, {
    method: 'GET',
    headers: getAuthHeaders(),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch applicants: ${response.statusText}`);
  }

  return response.json();
}
