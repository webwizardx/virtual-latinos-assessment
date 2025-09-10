"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Plus } from "lucide-react"
import { JobTable } from "@/components/job-table"
import { JobDetailDrawer } from "@/components/job-detail-drawer"
import { JobFormModal } from "@/components/job-form-modal"
import { jobPostsApi } from "@/lib/api/job-posts"
import type { JobPost, CreateJobRequest } from "@/lib/types"
import type { JobPostsApiResponse } from "@/lib/api/job-posts"

export default function JobBoardPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [jobData, setJobData] = useState<JobPostsApiResponse>({
    data: [],
    meta: { current_page: 1, last_page: 1, total: 0, per_page: 15 },
    message: "",
  })
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedJob, setSelectedJob] = useState<JobPost | null>(null)
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false)
  const [isFormModalOpen, setIsFormModalOpen] = useState(false)
  const [editingJob, setEditingJob] = useState<JobPost | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const fetchJobPosts = async () => {
    try {
      setIsLoading(true)
      const data = await jobPostsApi.getJobPosts(
        currentPage,
        15,
        searchQuery || undefined,
        departmentFilter !== "all" ? departmentFilter : undefined,
        statusFilter !== "all" ? statusFilter : undefined,
      )
      setJobData(data)
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to fetch job posts",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchJobPosts()
  }, [currentPage, searchQuery, departmentFilter, statusFilter])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  const handleDepartmentFilter = (department: string) => {
    setDepartmentFilter(department)
    setCurrentPage(1)
  }

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status)
    setCurrentPage(1)
  }

  const handleJobClick = (job: JobPost) => {
    setSelectedJob(job)
    setIsDetailDrawerOpen(true)
  }

  const handleViewApplicants = (jobId: number) => {
    router.push(`/admin/jobs/${jobId}/applicants`)
  }

  const handleEdit = (job: JobPost) => {
    setEditingJob(job)
    setIsFormModalOpen(true)
    setIsDetailDrawerOpen(false)
  }

  const handleDelete = async (jobId: number) => {
    try {
      await jobPostsApi.deleteJobPost(jobId)
      toast({
        title: "Job Deleted",
        description: "The job post has been successfully deleted.",
      })
      fetchJobPosts() // Refresh the list
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete job post",
        variant: "destructive",
      })
      throw error // Re-throw to let the table component handle the loading state
    }
  }

  const handleAddNew = () => {
    setEditingJob(null)
    setIsFormModalOpen(true)
  }

  const handleCloseDetailDrawer = () => {
    setIsDetailDrawerOpen(false)
    setSelectedJob(null)
  }

  const handleCloseFormModal = () => {
    setIsFormModalOpen(false)
    setEditingJob(null)
  }

  const handleFormSubmit = async (data: CreateJobRequest) => {
    setIsSubmitting(true)

    try {
      if (editingJob) {
        await jobPostsApi.updateJobPost(editingJob.id, data)
        toast({
          title: "Job Updated",
          description: `"${data.title}" has been successfully updated.`,
        })
      } else {
        await jobPostsApi.createJobPost(data)
        toast({
          title: "Job Created",
          description: `"${data.title}" has been successfully created.`,
        })
      }

      handleCloseFormModal()
      fetchJobPosts() // Refresh the list
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Job Posts</h1>
          <p className="text-muted-foreground">Manage your company's job postings</p>
        </div>
        <Button onClick={handleAddNew} className="gap-2">
          <Plus className="h-4 w-4" />
          Add New Job
        </Button>
      </div>

      <JobTable
        data={jobData}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onJobClick={handleJobClick}
        onViewApplicants={handleViewApplicants}
        onPageChange={handlePageChange}
        onSearch={handleSearch}
        onDepartmentFilter={handleDepartmentFilter}
        onStatusFilter={handleStatusFilter}
      />

      <JobDetailDrawer
        job={selectedJob}
        open={isDetailDrawerOpen}
        onClose={handleCloseDetailDrawer}
        onEdit={handleEdit}
      />

      <JobFormModal
        open={isFormModalOpen}
        onClose={handleCloseFormModal}
        onSubmit={handleFormSubmit}
        job={editingJob}
        isLoading={isSubmitting}
      />
    </div>
  )
}
