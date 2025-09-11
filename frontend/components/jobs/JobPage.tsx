'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Plus } from 'lucide-react';
import { JobTable } from '@/components/jobs/JobTable';
import { JobFormModal } from '@/components/jobs/JobFormModal';
import type { JobPost, CreateJobRequest } from '@/lib/types';
import { createJobPost, deleteJobPost, updateJobPost, type JobPostsApiResponse } from '@/app/admin/jobs/actions';

export type JobPageProps = {
  jobPostData: JobPostsApiResponse;
};

export default function JobPage({ jobPostData }: JobPageProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobPost | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleViewApplicants = (jobId: number) => {
    router.push(`/admin/jobs/${jobId}/applicants`);
  };

  const handleEdit = (job: JobPost) => {
    setEditingJob(job);
    setIsFormModalOpen(true);
  };

  const handleDelete = async (jobId: number) => {
    try {
      await deleteJobPost(jobId);
      toast({
        title: 'Job Deleted',
        description: 'The job post has been successfully deleted.',
      });
      router.refresh();
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to delete job post',
        variant: 'destructive',
      });
      throw error;
    }
  };

  const handleAddNew = () => {
    setEditingJob(null);
    setIsFormModalOpen(true);
  };

  const handleCloseFormModal = () => {
    setIsFormModalOpen(false);
    setEditingJob(null);
  };

  const handleFormSubmit = async (data: CreateJobRequest) => {
    setIsSubmitting(true);

    try {
      if (editingJob) {
        await updateJobPost(editingJob.id, data);
        toast({
          title: 'Job Updated',
          description: `"${data.title}" has been successfully updated.`,
        });
      } else {
        await createJobPost(data);
        toast({
          title: 'Job Created',
          description: `"${data.title}" has been successfully created.`,
        });
      }

      handleCloseFormModal();
      router.push(`/admin/jobs`);
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
        jobPostsData={jobPostData}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onViewApplicants={handleViewApplicants}
      />

      <JobFormModal
        open={isFormModalOpen}
        onClose={handleCloseFormModal}
        onSubmit={handleFormSubmit}
        job={editingJob}
        isLoading={isSubmitting}
      />
    </div>
  );
}
