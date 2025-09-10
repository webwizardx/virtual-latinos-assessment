"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Mail, Calendar } from "lucide-react"
import type { Applicant } from "@/lib/types"

// Mock data for job-specific applicants
const mockJobApplicants: Record<number, { job: { id: number; title: string }; applicants: Applicant[] }> = {
  1: {
    job: { id: 1, title: "Senior Frontend Developer" },
    applicants: [
      {
        id: 1,
        first_name: "John",
        last_name: "Doe",
        email: "john.doe@example.com",
        status: "reviewed",
        pivot: { applied_at: "2024-01-15T10:30:00Z" },
      },
      {
        id: 2,
        first_name: "Jane",
        last_name: "Smith",
        email: "jane.smith@example.com",
        status: "new",
        pivot: { applied_at: "2024-01-16T14:20:00Z" },
      },
      {
        id: 3,
        first_name: "Mike",
        last_name: "Johnson",
        email: "mike.johnson@example.com",
        status: "interviewed",
        pivot: { applied_at: "2024-01-14T09:15:00Z" },
      },
    ],
  },
  2: {
    job: { id: 2, title: "Product Manager" },
    applicants: [
      {
        id: 4,
        first_name: "Sarah",
        last_name: "Wilson",
        email: "sarah.wilson@example.com",
        status: "new",
        pivot: { applied_at: "2024-01-17T11:45:00Z" },
      },
    ],
  },
}

export default function JobApplicantsPage() {
  const params = useParams()
  const router = useRouter()
  const jobId = Number.parseInt(params.id as string)

  const [jobData, setJobData] = useState<{ job: { id: number; title: string }; applicants: Applicant[] } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call to fetch job applicants
    const fetchJobApplicants = async () => {
      setLoading(true)
      // In real implementation, this would be: await fetch(`/api/jobs/${jobId}/applicants`)
      await new Promise((resolve) => setTimeout(resolve, 500)) // Simulate loading

      const data = mockJobApplicants[jobId]
      setJobData(data || null)
      setLoading(false)
    }

    fetchJobApplicants()
  }, [jobId])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100"
      case "reviewed":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
      case "interviewed":
        return "bg-purple-100 text-purple-800 hover:bg-purple-100"
      case "hired":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "rejected":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      default:
        return ""
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto py-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading applicants...</div>
        </div>
      </div>
    )
  }

  if (!jobData) {
    return (
      <div className="container mx-auto py-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Button>
        </div>
        <Card>
          <CardContent className="flex items-center justify-center h-64">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Job Not Found</h3>
              <p className="text-muted-foreground">The requested job post could not be found.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Jobs
        </Button>
      </div>

      {/* Job Info Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">Applicants for: {jobData.job.title}</CardTitle>
          <CardDescription>Total applicants: {jobData.applicants.length}</CardDescription>
        </CardHeader>
      </Card>

      {/* Applicants Table */}
      <Card>
        <CardHeader>
          <CardTitle>Applicant List</CardTitle>
        </CardHeader>
        <CardContent>
          {jobData.applicants.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No applicants found for this job post.</div>
          ) : (
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Applied At</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobData.applicants.map((applicant) => (
                    <TableRow key={applicant.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="font-medium">
                          {applicant.first_name} {applicant.last_name}
                        </div>
                      </TableCell>
                      <TableCell>
                        <a
                          href={`mailto:${applicant.email}`}
                          className="flex items-center gap-2"
                        >
                          <Mail className="h-4 w-4" />
                          {applicant.email}
                        </a>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusColor(applicant.status)}>
                          {applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {formatDate(applicant.pivot.applied_at)}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
