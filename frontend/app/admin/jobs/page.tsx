"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Plus } from "lucide-react"
import { JobTable } from "@/components/job-table"
import { JobDetailDrawer } from "@/components/job-detail-drawer"
import { JobFormModal } from "@/components/job-form-modal"
import { getMockJobPosts } from "@/lib/mock-data"
import type { JobPost, JobPostResponse, CreateJobRequest } from "@/lib/types"

export default function JobBoardPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [jobData, setJobData] = useState<JobPostResponse>({
    data: [],
    meta: { current_page: 1, last_page: 1, total: 0, per_page: 10 },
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

  useEffect(() => {
    const data = getMockJobPosts(
      currentPage,
      10,
      searchQuery || undefined,
      departmentFilter !== "all" ? departmentFilter : undefined,
      statusFilter !== "all" ? statusFilter : undefined,
    )
    setJobData(data)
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

  const handleDelete = (jobId: number) => {
    // TODO: Implement delete confirmation dialog
    console.log("Delete job:", jobId)
    toast({
      title: "Delete functionality",
      description: "Delete confirmation will be implemented in a future update.",
    })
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
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      if (editingJob) {
        toast({
          title: "Job Updated",
          description: `"${data.title}" has been successfully updated.`,
        })
      } else {
        toast({
          title: "Job Created",
          description: `"${data.title}" has been successfully created.`,
        })
      }

      handleCloseFormModal()

      // Refresh data (in real app, this would refetch from API)
      const refreshedData = getMockJobPosts(
        currentPage,
        10,
        searchQuery || undefined,
        departmentFilter !== "all" ? departmentFilter : undefined,
        statusFilter !== "all" ? statusFilter : undefined,
      )
      setJobData(refreshedData)
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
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
