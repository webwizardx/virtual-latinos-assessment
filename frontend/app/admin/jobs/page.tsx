import { getJobPosts } from './actions';
import JobPage from '@/components/jobs/JobPage';

export default async function JobBoardPage({
  searchParams,
}: {
  searchParams: { page: number; per_page: number; search: string; department: string; is_active: string };
}) {
  const jobPostData = await getJobPosts({
    page: searchParams.page || 1,
    perPage: searchParams.per_page || 15,
    search: searchParams.search,
    department: searchParams.department,
    is_active: searchParams.is_active,
  });

  return <JobPage jobPostData={jobPostData} />;
}
