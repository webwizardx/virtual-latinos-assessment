"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { motion } from "framer-motion"
import type { JobPost, CreateJobRequest } from "@/lib/types"

interface JobFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: CreateJobRequest) => void
  job?: JobPost | null // For editing existing job
  isLoading?: boolean
}

const departments = [
  "Engineering",
  "Marketing",
  "Sales",
  "HR",
  "Product",
  "Operations",
  "Design",
  "Data & Analytics",
  "Customer Success",
  "Business Operations",
  "Human Resources"
] as const

export function JobFormModal({ open, onClose, onSubmit, job, isLoading = false }: JobFormModalProps) {
  const [formData, setFormData] = useState<CreateJobRequest>({
    title: "",
    description: "",
    department: "",
    is_active: true,
  })
  const [errors, setErrors] = useState<Partial<CreateJobRequest>>({})

  // Reset form when modal opens/closes or job changes
  useEffect(() => {
    if (open) {
      if (job) {
        // Editing existing job
        setFormData({
          title: job.title,
          description: job.description,
          department: job.department,
          is_active: job.is_active,
        })
      } else {
        // Creating new job
        setFormData({
          title: "",
          description: "",
          department: "",
          is_active: true,
        })
      }
      setErrors({})
    }
  }, [open, job])

  const validateForm = (): boolean => {
    const newErrors: Partial<CreateJobRequest> = {}

    if (!formData.title.trim()) {
      newErrors.title = "Title is required"
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required"
    }

    if (!formData.department) {
      newErrors.department = "Department is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    onSubmit(formData)
  }

  const handleInputChange = (field: keyof CreateJobRequest, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const isEditing = !!job

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <DialogHeader>
            <DialogTitle className="text-2xl">{isEditing ? "Edit Job Post" : "Create New Job Post"}</DialogTitle>
            <DialogDescription>
              {isEditing ? "Update the job post details below." : "Fill in the details to create a new job posting."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6 py-4">
            {/* Title Field */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium">
                Job Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="e.g. Senior Frontend Developer"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className={errors.title ? "border-destructive focus-visible:ring-destructive" : ""}
                disabled={isLoading}
              />
              {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
            </div>

            {/* Department Field */}
            <div className="space-y-2">
              <Label htmlFor="department" className="text-sm font-medium">
                Department <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.department}
                onValueChange={(value) => handleInputChange("department", value)}
                disabled={isLoading}
              >
                <SelectTrigger className={errors.department ? "border-destructive focus:ring-destructive" : ""}>
                  <SelectValue placeholder="Select a department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.department && <p className="text-sm text-destructive">{errors.department}</p>}
            </div>

            {/* Description Field */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-medium">
                Job Description <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Describe the role, responsibilities, requirements, and qualifications..."
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                className={`min-h-[120px] resize-none ${
                  errors.description ? "border-destructive focus-visible:ring-destructive" : ""
                }`}
                disabled={isLoading}
              />
              {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
            </div>

            {/* Status Field */}
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="is_active" className="text-sm font-medium">
                  Job Status
                </Label>
                <p className="text-sm text-muted-foreground">
                  {formData.is_active
                    ? "This job post is active and visible to applicants"
                    : "This job post is inactive and hidden from applicants"}
                </p>
              </div>
              <Switch
                id="is_active"
                checked={formData.is_active}
                onCheckedChange={(checked) => handleInputChange("is_active", checked)}
                disabled={isLoading}
              />
            </div>
          </form>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" onClick={handleSubmit} disabled={isLoading} className="min-w-[100px]">
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  {isEditing ? "Updating..." : "Creating..."}
                </div>
              ) : isEditing ? (
                "Update Job"
              ) : (
                "Create Job"
              )}
            </Button>
          </DialogFooter>
        </motion.div>
      </DialogContent>
    </Dialog>
  )
}
