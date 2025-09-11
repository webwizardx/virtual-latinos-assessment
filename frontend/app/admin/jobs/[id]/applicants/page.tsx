import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Mail, Calendar } from 'lucide-react';
import { getJobPost, getJobPostApplicants } from '../../actions';
import GoBackButton from '@/components/jobs/GoBackButton';

export default async function JobApplicantsPage({ params }: { params: { id: string } }) {
  const jobId = Number.parseInt(params.id as string);

  const job = await getJobPost(jobId);
  const applicants = await getJobPostApplicants(jobId);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-100';
      case 'reviewed':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      case 'accepted':
        return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'rejected':
        return 'bg-red-100 text-red-800 hover:bg-red-100';
      default:
        return '';
    }
  };

  if (!job) {
    return (
      <div className="container mx-auto py-6">
        <div className="flex items-center gap-4 mb-6">
          <GoBackButton />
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
    );
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <GoBackButton />
      </div>

      {/* Job Info Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">Applicants for: {job.data.title}</CardTitle>
          <CardDescription>Total applicants: {applicants.meta.total}</CardDescription>
        </CardHeader>
      </Card>

      {/* Applicants Table */}
      <Card>
        <CardHeader>
          <CardTitle>Applicant List</CardTitle>
        </CardHeader>
        <CardContent>
          {applicants.meta.total === 0 ? (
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
                  {applicants.data.map((applicant) => (
                    <TableRow key={applicant.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="font-medium">
                          {applicant.first_name} {applicant.last_name}
                        </div>
                      </TableCell>
                      <TableCell>
                        <a href={`mailto:${applicant.email}`} className="flex items-center gap-2">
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
  );
}
