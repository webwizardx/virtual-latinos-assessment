'use client';

import { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Edit, Trash2, Search, Users } from 'lucide-react';
import { ConfirmationDialog } from '@/components/ui/confirmation-dialog';
import type { JobPost } from '@/lib/types';
import type { JobPostsApiResponse } from '@/app/admin/jobs/actions';
import { useRouter, useSearchParams } from 'next/navigation';

interface JobTableProps {
  jobPostsData: JobPostsApiResponse;
  onEdit: (job: JobPost) => void;
  onDelete: (jobId: number) => Promise<void>;
  onViewApplicants: (jobId: number) => void;
}

export function JobTable({ jobPostsData, onEdit, onDelete, onViewApplicants }: JobTableProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'true' | 'false'>('all');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState<JobPost | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const params = new URLSearchParams(window.location.search);
    params.set('search', value);
    router.push(`/admin/jobs?${params.toString()}`);
  };

  const handleDepartmentChange = (value: string) => {
    setDepartmentFilter(value);
    const params = new URLSearchParams(window.location.search);
    params.set('department', value);
    router.push(`/admin/jobs?${params.toString()}`);
  };

  const handleStatusChange = (value: typeof statusFilter) => {
    setStatusFilter(value);
    const params = new URLSearchParams(window.location.search);
    params.set('is_active', value);
    router.push(`/admin/jobs?${params.toString()}`);
  };

  const handleDeleteClick = (job: JobPost) => {
    setJobToDelete(job);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!jobToDelete) return;

    try {
      setIsDeleting(true);
      await onDelete(jobToDelete.id);
      router.push(`/admin/jobs`);
    } finally {
      setIsDeleting(false);
      setJobToDelete(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });
  };

  const renderPaginationItems = () => {
    const { current_page, last_page } = jobPostsData.meta;
    const items = [];

    // Previous button
    items.push(
      <PaginationItem key="prev">
        <PaginationPrevious
          onClick={() => current_page > 1 && router.push(`/admin/jobs?page=${current_page - 1}`)}
          className={current_page <= 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
        />
      </PaginationItem>,
    );

    // Page numbers
    const startPage = Math.max(1, current_page - 2);
    const endPage = Math.min(last_page, current_page + 2);

    if (startPage > 1) {
      items.push(
        <PaginationItem key={1}>
          <PaginationLink onClick={() => router.push(`/admin/jobs?page=1`)} className="cursor-pointer">
            1
          </PaginationLink>
        </PaginationItem>,
      );
      if (startPage > 2) {
        items.push(
          <PaginationItem key="ellipsis1">
            <PaginationEllipsis />
          </PaginationItem>,
        );
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      items.push(
        <PaginationItem key={i}>
          <PaginationLink
            onClick={() => router.push(`/admin/jobs?page=${i}`)}
            isActive={i === current_page}
            className="cursor-pointer"
          >
            {i}
          </PaginationLink>
        </PaginationItem>,
      );
    }

    if (endPage < last_page) {
      if (endPage < last_page - 1) {
        items.push(
          <PaginationItem key="ellipsis2">
            <PaginationEllipsis />
          </PaginationItem>,
        );
      }
      items.push(
        <PaginationItem key={last_page}>
          <PaginationLink onClick={() => router.push(`/admin/jobs?page=${last_page}`)} className="cursor-pointer">
            {last_page}
          </PaginationLink>
        </PaginationItem>,
      );
    }

    // Next button
    items.push(
      <PaginationItem key="next">
        <PaginationNext
          onClick={() => current_page < last_page && router.push(`/admin/jobs?page=${current_page + 1}`)}
          className={current_page >= last_page ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
        />
      </PaginationItem>,
    );

    return items;
  };

  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
    setDepartmentFilter(searchParams.get('department') || 'all');
    setStatusFilter((searchParams.get('is_active') as typeof statusFilter) || 'all');
  }, [searchParams]);

  return (
    <div className="space-y-4">
      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search job titles..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Select value={departmentFilter} onValueChange={handleDepartmentChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="Engineering">Engineering</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Sales">Sales</SelectItem>
              <SelectItem value="HR">HR</SelectItem>
              <SelectItem value="Product">Product</SelectItem>
              <SelectItem value="Operations">Operations</SelectItem>
              <SelectItem value="Design">Design</SelectItem>
              <SelectItem value="Data & Analytics">Data & Analytics</SelectItem>
              <SelectItem value="Customer Success">Customer Success</SelectItem>
              <SelectItem value="Business Operations">Business Operations</SelectItem>
              <SelectItem value="Human Resources">Human Resources</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={handleStatusChange}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="true">Active</SelectItem>
              <SelectItem value="false">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Data Table */}
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead className="w-[140px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobPostsData.data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No job posts found.
                </TableCell>
              </TableRow>
            ) : (
              jobPostsData.data.map((job) => (
                <TableRow key={job.id} className="hover:bg-muted/50">
                  <TableCell className="font-mono text-sm">{job.id}</TableCell>
                  <TableCell>
                    <button className="text-left focus:outline-none">
                      <div className="font-medium">{job.title}</div>
                      <div className="text-sm text-muted-foreground line-clamp-1">
                        {job.description.substring(0, 60)}...
                      </div>
                    </button>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-normal">
                      {job.department}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={job.is_active ? 'default' : 'secondary'}
                      className={job.is_active ? 'bg-green-100 text-green-800 hover:bg-green-100' : ''}
                    >
                      {job.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{formatDate(job.created_at)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewApplicants(job.id)}
                        className="h-8 w-8 p-0"
                        title="View Applicants"
                      >
                        <Users className="h-4 w-4" />
                        <span className="sr-only">View applicants</span>
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onEdit(job)} className="h-8 w-8 p-0">
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Edit job</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteClick(job)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        title="Delete job"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete job</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {jobPostsData.meta.last_page > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {(jobPostsData.meta.current_page - 1) * jobPostsData.meta.per_page + 1} to{' '}
            {Math.min(jobPostsData.meta.current_page * jobPostsData.meta.per_page, jobPostsData.meta.total)} of{' '}
            {jobPostsData.meta.total} results
          </div>
          <Pagination>
            <PaginationContent>{renderPaginationItems()}</PaginationContent>
          </Pagination>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Job Post"
        description={
          jobToDelete
            ? `Are you sure you want to delete "${jobToDelete.title}"? This action cannot be undone and will permanently remove the job post and all associated data.`
            : ''
        }
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
      />
    </div>
  );
}
