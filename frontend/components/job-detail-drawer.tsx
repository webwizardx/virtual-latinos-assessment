"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { Calendar, Mail, User, Users, Building2, Edit } from "lucide-react"
import type { JobPost, Applicant } from "@/lib/types"
import { motion } from "framer-motion"

interface JobDetailDrawerProps {
  job: JobPost | null
  open: boolean
  onClose: () => void
  onEdit: (job: JobPost) => void
}

export function JobDetailDrawer({ job, open, onClose, onEdit }: JobDetailDrawerProps) {
  if (!job) return null

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusColor = (status: Applicant["status"]) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100"
      case "reviewed":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
      case "interviewed":
        return "bg-purple-100 text-purple-800 hover:bg-purple-100"
      case "rejected":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      case "hired":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  const getStatusLabel = (status: Applicant["status"]) => {
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto p-4">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          <SheetHeader className="space-y-4 p-0">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <SheetTitle className="text-2xl font-semibold text-balance">{job.title}</SheetTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Building2 className="h-4 w-4" />
                    {job.department}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {formatDate(job.created_at)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={job.is_active ? "default" : "secondary"}
                  className={job.is_active ? "bg-green-100 text-green-800 hover:bg-green-100" : ""}
                >
                  {job.is_active ? "Active" : "Inactive"}
                </Badge>
                <Button variant="outline" size="sm" onClick={() => onEdit(job)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>
            <SheetDescription className="text-left">
              View job details and manage applicants for this position.
            </SheetDescription>
          </SheetHeader>

          <div className="mt-6 space-y-6">
            {/* Job Description */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Job Description</h3>
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{job.description}</p>
              </div>
            </div>

            <Separator />

            {/* Applicants Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Applicants ({job.applicants?.length || 0})
                </h3>
              </div>

              {!job.applicants || job.applicants.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border bg-muted/20 p-8 text-center">
                  <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No applicants yet</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Applications will appear here when candidates apply for this position.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {job.applicants.map((applicant, index) => (
                    <motion.div
                      key={applicant.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.1 }}
                      className="rounded-lg border border-border bg-card p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">
                              {applicant.first_name} {applicant.last_name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Mail className="h-4 w-4" />
                            <a
                              href={`mailto:${applicant.email}`}
                              className=" hover:underline   focus:outline-none"
                            >
                              {applicant.email}
                            </a>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            Applied {formatDate(applicant.pivot.applied_at)}
                          </div>
                        </div>
                        <Badge className={getStatusColor(applicant.status)}>{getStatusLabel(applicant.status)}</Badge>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </SheetContent>
    </Sheet>
  )
}
