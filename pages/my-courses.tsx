// pages/my-courses.tsx
import Layout from '../components/Layout';
import { useAppSelector } from '../store/hooks';
import mockCourses from '../data/mockCourses';

export default function MyCourses() {
  const { enrolledCourseIds } = useAppSelector((s: any) => s.enrollment);
  const my = mockCourses.filter(c => enrolledCourseIds.includes(c.id));

  return (
    <Layout>
      <h2>Khóa học của tôi</h2>
      {my.length === 0 ? (
        <p>Chưa ghi danh khóa học nào.</p>
      ) : (
        <ul>
          {my.map(c => <li key={c.id}>{c.title}</li>)}
        </ul>
      )}
    </Layout>
  );
}
