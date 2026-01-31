import Layout from '../../components/Layout';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchCourses } from '../../slices/coursesSlice';


export default function CoursesPage() {
const dispatch = useAppDispatch();
const { list, loading } = useAppSelector(s => s.courses as any);
const [q, setQ] = useState('');


useEffect(() => { dispatch(fetchCourses({})); }, [dispatch]);


return (
<Layout>
<h2>Danh sách khóa học</h2>
<div style={{ marginBottom: 12 }}>
<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm kiếm" />
<button onClick={() => dispatch(fetchCourses({ q }))}>Tìm</button>
</div>



{loading ? <p>Đang tải...</p> : (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
        {list.map((c: any) => (
            <article key={c.id} style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>
                <h3>{c.title}</h3>
                <p>{c.shortDesc}</p>
                <Link href={`/courses/${c.slug}`}>Xem chi tiết</Link>
            </article>
        ))}
    </div>
)}
</Layout>
);
}