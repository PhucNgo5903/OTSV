// pages/courses/[slug].tsx
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { enroll, unenroll } from '../../slices/enrollmentSlice';

export default function CourseDetail() {
  const router = useRouter();
  const { slug } = router.query;
  const [course, setCourse] = useState<any>(null);
  const dispatch = useAppDispatch();

  const { enrolledCourseIds } = useAppSelector((s: any) => s.enrollment);
  const isEnrolled = course && enrolledCourseIds.includes(course.id);

  useEffect(() => {
    if (!slug) return;
    fetch('/api/courses/' + slug)
      .then(r => r.json())
      .then(setCourse);
  }, [slug]);

  if (!course) return <Layout><p>Đang tải...</p></Layout>;

  return (
    <Layout>
      <h2>{course.title}</h2>
      <p>{course.longDesc}</p>
      <p>Giảng viên: {course.instructor.name}</p>

      {isEnrolled ? (
        <button onClick={() => dispatch(unenroll(course.id))}>
          Hủy ghi danh
        </button>
      ) : (
        <button onClick={() => dispatch(enroll(course.id))}>
          Ghi danh
        </button>
      )}

      <h3>Chương học</h3>
      <ul>
        {course.lessons.map((l: any) => (
          <li key={l.id}>
            <a href={`/lessons/${l.id}`}>{l.title}</a>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
