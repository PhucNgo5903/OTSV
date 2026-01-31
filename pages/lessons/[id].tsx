import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import mockCourses from '../../data/mockCourses';


export default function LessonPage() {
const router = useRouter();
const { id } = router.query;
const lesson = mockCourses.flatMap(c => c.lessons).find(l => l.id === id);


if (!lesson) return <Layout><p>Bài học không tìm thấy</p></Layout>;


return (
<Layout>
<h2>{lesson.title}</h2>
<div style={{ border: '1px solid #ddd', padding: 12 }}>
<p>Video placeholder (embed URL: {lesson.videoUrl || '–'})</p>
<div dangerouslySetInnerHTML={{ __html: lesson.content || '' }} />
</div>
</Layout>
);
}