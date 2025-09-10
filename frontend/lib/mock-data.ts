import type { JobPost, JobPostResponse, Applicant } from "./types"

// Mock applicants data
const mockApplicants: Applicant[] = [
  {
    id: 1,
    first_name: "Sarah",
    last_name: "Johnson",
    email: "sarah.johnson@email.com",
    status: "new",
    pivot: { applied_at: "2024-01-15T10:30:00Z" },
  },
  {
    id: 2,
    first_name: "Michael",
    last_name: "Chen",
    email: "michael.chen@email.com",
    status: "reviewed",
    pivot: { applied_at: "2024-01-14T14:20:00Z" },
  },
  {
    id: 3,
    first_name: "Emily",
    last_name: "Rodriguez",
    email: "emily.rodriguez@email.com",
    status: "interviewed",
    pivot: { applied_at: "2024-01-13T09:15:00Z" },
  },
]

// Mock job posts data
const mockJobPosts: JobPost[] = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    description:
      "We are looking for an experienced frontend developer to join our engineering team. You will be responsible for building user-facing features using React, TypeScript, and modern web technologies. The ideal candidate has 5+ years of experience in frontend development and a strong understanding of web performance optimization.",
    department: "Engineering",
    is_active: true,
    created_at: "2024-01-10T08:00:00Z",
    applicants: mockApplicants,
  },
  {
    id: 2,
    title: "Product Marketing Manager",
    description:
      "Join our marketing team as a Product Marketing Manager. You will be responsible for developing go-to-market strategies, creating compelling product messaging, and working closely with product and sales teams to drive growth.",
    department: "Marketing",
    is_active: true,
    created_at: "2024-01-08T10:30:00Z",
    applicants: mockApplicants.slice(0, 2),
  },
  {
    id: 3,
    title: "Sales Development Representative",
    description:
      "We're seeking a motivated Sales Development Representative to join our growing sales team. You will be responsible for prospecting, qualifying leads, and setting up meetings for our account executives.",
    department: "Sales",
    is_active: false,
    created_at: "2024-01-05T14:15:00Z",
    applicants: [],
  },
  {
    id: 4,
    title: "HR Business Partner",
    description:
      "Looking for an experienced HR Business Partner to support our growing organization. You will partner with leadership teams to develop HR strategies that support business objectives.",
    department: "HR",
    is_active: true,
    created_at: "2024-01-03T11:45:00Z",
    applicants: mockApplicants.slice(1, 3),
  },
  {
    id: 5,
    title: "Product Designer",
    description:
      "Join our product team as a Product Designer. You will be responsible for creating intuitive user experiences and beautiful interfaces for our web and mobile applications.",
    department: "Product",
    is_active: true,
    created_at: "2024-01-01T16:20:00Z",
    applicants: mockApplicants.slice(0, 1),
  },
]

export function getMockJobPosts(
  page = 1,
  perPage = 10,
  search?: string,
  department?: string,
  status?: string,
): JobPostResponse {
  let filteredJobs = [...mockJobPosts]

  // Apply filters
  if (search) {
    filteredJobs = filteredJobs.filter((job) => job.title.toLowerCase().includes(search.toLowerCase()))
  }

  if (department && department !== "all") {
    filteredJobs = filteredJobs.filter((job) => job.department === department)
  }

  if (status && status !== "all") {
    const isActive = status === "active"
    filteredJobs = filteredJobs.filter((job) => job.is_active === isActive)
  }

  // Calculate pagination
  const total = filteredJobs.length
  const lastPage = Math.ceil(total / perPage)
  const startIndex = (page - 1) * perPage
  const endIndex = startIndex + perPage
  const paginatedJobs = filteredJobs.slice(startIndex, endIndex)

  return {
    data: paginatedJobs,
    meta: {
      current_page: page,
      last_page: lastPage,
      total,
      per_page: perPage,
    },
  }
}
