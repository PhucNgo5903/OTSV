import Layout from '../components/Layout';
import Link from 'next/link';
import Slider from 'react-slick';
import { useState } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Add fade animation
const fadeAnimation = `
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;

// Add the animation to the document
if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.innerHTML = fadeAnimation;
    document.head.appendChild(style);
}

export default function Home() {
    const [activeTab, setActiveTab] = useState('TẦM NHÌN');

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
    };

    // feedback slider: we will show one slide at a time, each slide contains 4 feedback cards
    const feedbackSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3500,
    };

    const feedbacks = Array.from({ length: 16 }, (_, i) => i + 1);
    const feedbackChunks: number[][] = [];
    for (let i = 0; i < feedbacks.length; i += 4) {
        feedbackChunks.push(feedbacks.slice(i, i + 4));
    }

    const stats = [
        { value: '11+', label: 'Năm', icon: 'building' },
        { value: '18+', label: 'Trường', icon: 'graduation' },
        { value: '450+', label: 'Khóa Học', icon: 'book' },
        { value: '300K+', label: 'Học Viên', icon: 'users' },
        { value: '30K', label: 'Đánh Giá', icon: 'star' },
        { value: '99%', label: 'Qua Môn', icon: 'check' },
    ];

    const schools = [
        { name: 'ĐẠI HỌC KINH TẾ QUỐC DÂN', code: 'NEU', courses: 152 },
        { name: 'ĐẠI HỌC XÂY DỰNG', code: 'HUCE', courses: 54 },
        { name: 'ĐẠI HỌC KINH TẾ THÀNH PHỐ HCM', code: 'UEH', courses: 36 },
        { name: 'ĐẠI HỌC KINH TẾ - LUẬT HCM', code: 'UEL', courses: 23 },
        { name: 'ĐẠI HỌC NGÂN HÀNG THÀNH PHỐ HCM', code: 'HUB', courses: 20 },
        { name: 'ĐẠI HỌC THƯƠNG MẠI', code: 'TMU', courses: 33 },
        { name: 'ĐH BÁCH KHOA HÀ NỘI', code: 'HUST', courses: 35 },
        { name: 'HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN...', code: 'PTIT', courses: 4 },
        { name: 'HỌC VIỆN TÔN ĐỨC THẮNG', code: 'TDTU', courses: 11 },
        { name: 'ĐẠI HỌC TÀI CHÍNH - MARKETING', code: 'UFM', courses: 11 },
        { name: 'ĐẠI HỌC QUỐC GIA HÀ NỘI', code: 'VNU', courses: 10 },
        { name: 'ĐẠI HỌC VINH', code: 'VINH', courses: 7 },
    ];

    return (
        <Layout>
            <div style={{ maxWidth: 1400, margin: '0 auto' }}>

                {/* Hero Section */}
                <div style={{ marginBottom: 0 }}>
                    <Slider {...sliderSettings}>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((index) => (
                            <div key={index}>
                                <div style={{ height: '400px', overflow: 'hidden' }}>
                                    <img
                                        src={`/slider/slide${index}.png`}
                                        alt={`Slide ${index}`}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover'
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>

                {/* Stats Section */}
                <section style={{ marginBottom: 40, background: '#fff', padding: '20px 0' }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center', marginBottom: 0, background: '#ffffffff', padding: '48px 0' }}>

                        <h1 style={{
                            fontSize: '1.5em',
                            marginBottom: 40,
                            color: '#2f3f5d',
                            fontWeight: 'bold'
                        }}>
                            ÔN THI SINH VIÊN - THAY ĐỔI CÁCH HỌC VÀ THI CỦA BẠN
                        </h1>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 40,
                            flexWrap: 'wrap',
                            maxWidth: 1200,
                            margin: '0 auto'
                        }}>
                            {stats.map((stat, index) => (
                                <div key={index} style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 16,
                                    width: 140
                                }}>
                                    <div
                                        style={{
                                            width: 100,
                                            height: 100,
                                            borderRadius: '50%',
                                            background: '#eef4ff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'all 0.3s ease',
                                            cursor: 'pointer',
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                    >
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            style={{
                                                color: '#194f81ff',
                                                transition: 'all 0.3s ease'
                                            }}
                                        >
                                            {stat.icon === 'building' && <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />}
                                            {stat.icon === 'graduation' && <path d="M12 3L1 9l11 6l9-4.91V17h2V9L12 3z M17.97 9.85L12 13L4.16 8.89L12 4.78L17.97 9.85z" />}
                                            {stat.icon === 'book' && <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5c-1.95 0-4.05.4-5.5 1.5c-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5c.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5c1.35-.85 3.8-1.5 5.5-1.5c1.65 0 3.35.3 4.75 1.05c.1.05.15.05.25.05c.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5c-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5c1.2 0 2.4.15 3.5.5v11.5z" />}
                                            {stat.icon === 'users' && <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />}
                                            {stat.icon === 'star' && <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21z" />}
                                            {stat.icon === 'check' && <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />}
                                        </svg>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '1.8em', fontWeight: 'bold', color: '#12375aff', marginBottom: 4 }}>{stat.value}</div>
                                        <div style={{ fontSize: '1em', color: '#637381' }}>{stat.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>

                {/* Schools Section */}
                <section style={{ marginBottom: 40, background: '#fff', padding: '20px 0' }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                        <h2 style={{
                            textAlign: 'center',
                            fontSize: '1.8em',
                            marginBottom: 12,
                            color: '#2f3f5d',
                            fontWeight: 'bold'
                        }}>
                            DANH SÁCH TRƯỜNG HỌC
                        </h2>
                        <p style={{ marginBottom: 32, color: '#666', textAlign: 'center' }}>
                            400+ khóa luyện chi tiết theo từng trường Đại học, giúp ôn thi hiệu quả
                        </p>

                        {/* Search Box */}
                        <div style={{
                            position: 'relative',
                            marginBottom: 32,
                            maxWidth: 600,
                            margin: '0 auto 32px'
                        }}>
                            <input
                                type="text"
                                placeholder="Tìm kiếm tên trường..."
                                style={{
                                    width: '100%',
                                    padding: '12px 16px 12px 40px',
                                    borderRadius: 8,
                                    border: '1px solid #ddd',
                                    fontSize: '1em',
                                    outline: 'none'
                                }}
                            />
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                style={{
                                    position: 'absolute',
                                    left: 12,
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#666'
                                }}
                            >
                                <path d="M21 21l-6-6m2-5a7 7 0..." />
                            </svg>
                        </div>

                        {/* Grid of Schools */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                            gap: 24
                        }}>
                            {schools.map(school => (
                                <div
                                    key={school.code}
                                    style={{
                                        background: '#fff',
                                        borderRadius: 8,
                                        padding: '24px',
                                        border: '1px solid #eee',
                                        transition: 'all 0.3s ease',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        minHeight: 100
                                    }}
                                    onMouseEnter={e => {
                                        const el = e.currentTarget as HTMLElement;
                                        el.style.background = '#fd4949ff';
                                        el.style.boxShadow = '0 10px 30px rgba(0,0,0,0.06)';

                                        const code = el.querySelector('.school-code') as HTMLElement | null;
                                        const name = el.querySelector('.school-name') as HTMLElement | null;
                                        const coursesEl = el.querySelector('.school-courses') as HTMLElement | null;
                                        const btn = el.querySelector('a') as HTMLElement | null;

                                        if (code) code.style.color = '#fdfdfdff';
                                        if (name) name.style.color = '#ffffffff';
                                        if (coursesEl) coursesEl.style.color = '#fffdfdff';
                                        if (btn) {
                                            btn.style.background = 'transparent';
                                            btn.style.color = '#f9f6f6ff';
                                            btn.style.border = '1px solid rgba(255, 255, 255, 0.06)';
                                        }
                                    }}
                                    onMouseLeave={e => {
                                        const el = e.currentTarget as HTMLElement;
                                        el.style.background = '#fff';
                                        el.style.boxShadow = 'none';

                                        const code = el.querySelector('.school-code') as HTMLElement | null;
                                        const name = el.querySelector('.school-name') as HTMLElement | null;
                                        const coursesEl = el.querySelector('.school-courses') as HTMLElement | null;
                                        const btn = el.querySelector('a') as HTMLElement | null;

                                        if (code) code.style.color = '#1e88e5';
                                        if (name) name.style.color = '#2f3f5d';
                                        if (coursesEl) coursesEl.style.color = '#666';
                                        if (btn) {
                                            btn.style.background = '#f3f4f6';
                                            btn.style.color = '#1e88e5';
                                            btn.style.border = '#f3f4f6';
                                        }
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 0 }}>
                                        <img
                                            src={`/universities/${school.code.toLowerCase()}.png`}
                                            alt={school.name}
                                            style={{
                                                width: 40,
                                                height: 40,
                                                objectFit: 'contain'
                                            }}
                                        />
                                        <div>
                                            <span className="school-code" style={{ color: '#1e88e5', fontWeight: 500 }}>{school.code}</span>
                                            <div className="school-name" style={{ color: '#2f3f5d', fontWeight: 500, margin: 0 }}>{school.name}</div>
                                        </div>
                                    </div>

                                    {/* Dòng dưới cùng */}
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}>
                                        <div className="school-courses" style={{ color: '#666', fontSize: '0.9em' }}>
                                            {school.courses} khóa học
                                        </div>
                                        <Link
                                            href={`/schools/${school.code}`}
                                            style={{
                                                textDecoration: 'none',
                                                background: '#f3f4f6',
                                                color: '#1e88e5',
                                                padding: '6px 12px',
                                                borderRadius: 4,
                                                fontSize: '0.9em',
                                                transition: 'all 0.2s ease',
                                            }}
                                            onMouseEnter={e => {
                                                const el = e.currentTarget as HTMLElement;
                                                // make border white when hovering the button
                                                el.style.border = '1px solid rgba(255,255,255,0.95)';
                                                el.style.color = '#fff';
                                            }}
                                            onMouseLeave={e => {
                                                const el = e.currentTarget as HTMLElement;
                                                el.style.border = 'none';
                                                el.style.color = '#1e88e5';
                                            }}
                                        >
                                            Xem thêm
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>
                {/* Why choose section */}
                <section style={{ padding: '20px 0', background: '#fff' }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '2em', marginBottom: 8, color: '#12375a', fontWeight: '700' }}>
                            VÌ SAO HƠN 200,000 BẠN CHỌN
                        </h2>
                        <div style={{ fontSize: '1.5em', color: '#ff1818', fontWeight: '700', marginBottom: 24 }}>ONTHISINHVIEN.COM</div>
                        <p style={{ maxWidth: 800, margin: '0 auto 40px', color: '#4b5868' }}>Bí quyết chinh phục điểm A các môn đại cương và chuyên ngành</p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, alignItems: 'start' }}>
                            <div style={{ textAlign: 'center', padding: 16 }}>
                                <div style={{ width: 96, height: 96, borderRadius: 22, background: '#ff1818', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                    {/* book icon */}
                                    <svg width="44" height="44" viewBox="0 0 24 24" fill="#fff">
                                        <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5c-1.95 0-4.05.4-5.5 1.5c-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5c.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5c1.35-.85 3.8-1.5 5.5-1.5c1.65 0 3.35.3 4.75 1.05c.1.05.15.05.25.05c.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5c-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5c1.2 0 2.4.15 3.5.5v11.5z" />
                                    </svg>
                                </div>
                                <h3 style={{ fontSize: '1.1em', marginBottom: 8, color: '#12375a', fontWeight: 700 }}>Em không biết môn này học cái gì?</h3>
                                <p style={{ color: '#56646f' }}>Đừng lo, Khóa luyện sẽ "Review để thi" lại cho em, để thi có bao nhiêu câu, rơi vào những phần kiến thức nào,...</p>
                            </div>

                            <div style={{ textAlign: 'center', padding: 16 }}>
                                <div style={{ width: 96, height: 96, borderRadius: 22, background: '#ff1818', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                    {/* pencil icon */}
                                    <svg width="44" height="44" viewBox="0 0 24 24" fill="#fff">
                                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" />
                                    </svg>
                                </div>
                                <h3 style={{ fontSize: '1.1em', marginBottom: 8, color: '#12375a', fontWeight: 700 }}>Em không biết bắt đầu học từ đâu?</h3>
                                <p style={{ color: '#56646f' }}>Khóa luyện luôn tạo ra "Lộ trình học tập" để học từ đầu đến cuối, biết mình đang học đến đâu, cần học thêm những gì.</p>
                            </div>

                            <div style={{ textAlign: 'center', padding: 16 }}>
                                <div style={{ width: 96, height: 96, borderRadius: 22, background: '#ff1818', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                    {/* light icon */}
                                    <svg width="44" height="44" viewBox="0 0 24 24" fill="#fff">
                                        <path d="M9 21h6v-1.5H9V21zM12 3a5 5 0 0 0-5 5c0 1.8.99 3.36 2.46 4.22L10 14.5V17h4v-2.5l.54-1.28A4.997 4.997 0 0 0 17 8a5 5 0 0 0-5-5z" />
                                    </svg>
                                </div>
                                <h3 style={{ fontSize: '1.1em', marginBottom: 8, color: '#12375a', fontWeight: 700 }}>Em không biết hỏi bài ai?</h3>
                                <p style={{ color: '#56646f' }}>Khóa luyện có một "Group chat" riêng để hỗ trợ em, giúp em trả lời các câu hỏi, giải đáp các thắc mắc về môn học nhé.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Video Section */}
                <section style={{ padding: '40px 0', background: '#eef6fb' }}>
                    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 16px' }}>

                        <div style={{ position: 'relative', paddingTop: '56.25%', boxShadow: '0 8px 30px rgba(23,33,69,0.08)', borderRadius: 8, overflow: 'hidden', background: '#fff' }}>
                            <iframe
                                src={`https://www.youtube.com/embed/L1kI-MVZtEY`}
                                title="Onthisinhvien - Giới thiệu"
                                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </section>
                {/* Feedback Slider Section */}
                <section style={{ background: '#f4f8fb' }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center', padding: '0 16px' }}>
                        <h2 style={{ fontSize: '2em', marginBottom: 20, color: '#12375a', fontWeight: 700 }}>PHẢN HỒI CỦA HỌC VIÊN KỲ TRƯỚC</h2>


                        <div style={{ margin: '0 auto', maxWidth: '100%', }}>
                            <Slider {...feedbackSettings}>
                                {feedbackChunks.map((chunk, idx) => (
                                    <div key={idx} style={{ padding: 8 }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                                            {chunk.map(n => (
                                                <div key={n} style={{ background: '#fff', borderRadius: 12, padding: 8, boxShadow: '0 8px 24px rgba(23,33,69,0.06)', minHeight: 160, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                                                        <div style={{ position: 'absolute', top: -14, left: 12, background: '#e9f0fb', color: '#12375a', fontWeight: 700, padding: '6px 10px', borderRadius: 12, fontSize: '0.85em' }}>Học Viên</div>
                                                        <img src={`/feedback/feedback${n}.webp`} alt={`Feedback ${n}`} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    </div>
                </section>

                {/* Social Media Section */}
                <section style={{ position: 'relative', padding: '60px 0', overflow: 'hidden' }}>
                    {/* Background image with blur */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundImage: 'url(https://media.istockphoto.com/id/670126518/photo/productivity-and-deadlines.jpg?s=612x612&w=0&k=20&c=9WesXgwMeDR4fX7LWilXW2lfWYLuXI9cZhWMOz-NCq8=)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        filter: 'blur(8px) brightness(0.8)',
                        transform: 'scale(1.1)', // Prevent blur edges from showing
                        zIndex: 0
                    }} />

                    <div style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
                        <h2 style={{
                            fontSize: '2em',
                            color: '#fff',
                            textAlign: 'center',
                            marginBottom: 12,
                            fontWeight: 700
                        }}>
                            OTSV TRÊN CÁC <span style={{ color: '#ff3b3b' }}>NỀN TẢNG</span> MẠNG XÃ HỘI
                        </h2>
                        <p style={{ textAlign: 'center', color: '#fff', marginBottom: 40 }}>
                            Nơi chia sẻ kiến thức, kỹ năng bổ ích dành cho sinh viên
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: 24 }}>
                            {/* YouTube Card */}
                            <div style={{
                                background: 'rgba(255, 255, 255, 0.6)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: 12,
                                padding: 24,
                                textAlign: 'center',
                                border: '1px solid rgba(255,255,255,0.2)',
                                width: 280,
                                maxWidth: '100%'
                            }}>
                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/YouTube_full-color_icon_%282017%29.svg/2560px-YouTube_full-color_icon_%282017%29.svg.png" alt="YouTube" style={{ width: 60, height: 60, marginBottom: 16 }} />
                                <div style={{ color: '#fff', fontSize: '1.8em', fontWeight: 700, marginBottom: 16 }}>3,780,618+</div>
                                <button style={{
                                    background: '#ff3b3b',
                                    color: '#fff',
                                    border: 'none',
                                    padding: '10px 24px',
                                    borderRadius: 8,
                                    fontSize: '0.9em',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}>LƯỢT XEM</button>
                            </div>

                            {/* TikTok Card */}
                            <div style={{
                                background: 'rgba(255, 255, 255, 0.6)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: 12,
                                padding: 24,
                                textAlign: 'center',
                                border: '1px solid rgba(255,255,255,0.2)',
                                width: 280,
                                maxWidth: '100%'
                            }}>
                                <img style={{ borderRadius: 30, width: 60, height: 60, marginBottom: 16 }} src="https://i.pinimg.com/736x/e1/0e/3f/e10e3f21d3b4e0f40b04b8fee7f40da4.jpg" alt="TikTok" />
                                <div style={{ color: '#fff', fontSize: '1.8em', fontWeight: 700, marginBottom: 16 }}>10,206,808+</div>
                                <button style={{
                                    background: '#ff3b3b',
                                    color: '#fff',
                                    border: 'none',
                                    padding: '10px 24px',
                                    borderRadius: 8,
                                    fontSize: '0.9em',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease'
                                }}>LƯỢT XEM</button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Student Exam Review System Section */}
                <section style={{
                    marginTop: -60,
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, #fff 60px, #fff 100%)',
                    position: 'relative',
                    zIndex: 1,
                    padding: '0 0 40px'
                }}>
                    <div style={{
                        maxWidth: 1000,
                        margin: '0 auto',
                        padding: '0 16px',
                        background: 'white',
                        borderRadius: '0px',
                        boxShadow: '0 -10px 30px rgba(0,0,0,0.1)',

                    }}>
                        <h1 style={{
                            textAlign: 'center',
                            fontSize: '1.8em',
                            color: '#12375a',
                            marginBottom: 32,
                            fontWeight: 700,
                            paddingTop: 32
                        }}>
                            HỆ THỐNG ÔN THI SINH VIÊN
                        </h1>

                        {/* Navigation Tabs */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 40,
                            marginBottom: 40,
                            flexWrap: 'wrap'
                        }}>
                            {['TẦM NHÌN', 'SỨ MỆNH', 'GIÁ TRỊ CỐT LÕI', 'CHẶNG ĐƯỜNG PHÁT TRIỂN', 'VĂN HÓA'].map((tab) => (
                                <div
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    style={{
                                        color: tab === activeTab ? '#ff3b3b' : '#333',
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        position: 'relative',
                                        paddingBottom: 4,
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    {tab}
                                    {tab === activeTab && (
                                        <div style={{
                                            position: 'absolute',
                                            bottom: -4,
                                            left: 0,
                                            right: 0,
                                            height: 2,
                                            background: '#ff3b3b',

                                        }} />
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Vision Content */}
                        <div style={{
                            textAlign: 'center',
                            marginBottom: 20,
                            display: activeTab === 'TẦM NHÌN' ? 'block' : 'none',
                            animation: 'fadeIn 0.5s ease'
                        }}>
                            <img
                                src="/system/vision.webp"
                                alt="Vision"
                                style={{
                                    maxWidth: '100%',
                                    height: 'auto',
                                    marginBottom: 24
                                }}
                            />
                            <p style={{
                                fontSize: '1.1em',
                                color: '#333',
                                lineHeight: 1.6,
                                maxWidth: 800,
                                margin: '0 auto',
                                marginBottom: 32
                            }}>
                                Bằng nỗ lực sáng tạo nội dung, công nghệ và đổi mới trong quản trị, ÔN THI SINH VIÊN mong muốn
                                trở thành công ty cổ phần mềm luyện thi được sinh viên sử dụng phổ biến nhất trong nước.
                            </p>
                            <br />
                        </div>

                        {/* Mission Content */}
                        <div style={{
                            textAlign: 'center',
                            marginBottom: 20,
                            display: activeTab === 'SỨ MỆNH' ? 'block' : 'none',
                            animation: 'fadeIn 0.5s ease'
                        }}>
                            <img
                                src="/system/mission.webp"
                                alt="Mission"
                                style={{
                                    maxWidth: '100%',
                                    height: 'auto',
                                    marginBottom: 24
                                }}
                            />
                            <p style={{
                                fontSize: '1.1em',
                                color: '#333',
                                lineHeight: 1.6,
                                maxWidth: 800,
                                margin: '0 auto',
                                marginBottom: 32
                            }}>
                                Sứ mệnh của OTSV là phát triển phần mềm luyện thi thay đổi cách học và ôn thi thông qua công cụ
                                tốt hơn đang dần bảo chứng sinh hoạt và tính năng thông minh tăng hiệu quả học tập.
                            </p>
                            <br />
                        </div>

                        {/* Core Values Content */}
                        <div style={{
                            display: activeTab === 'GIÁ TRỊ CỐT LÕI' ? 'block' : 'none',
                            animation: 'fadeIn 0.5s ease',
                            marginBottom: 20
                        }}>
                            <div style={{ maxWidth: 800, margin: '0 auto' }}>
                                <div style={{ marginBottom: 32 }}>
                                    <h3 style={{
                                        fontSize: '1.2em',
                                        color: '#12375a',
                                        marginBottom: 16,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 12
                                    }}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#ff3b3b">
                                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                                        </svg>
                                        Tâm Huyết
                                    </h3>
                                    <p style={{ color: '#56646f', lineHeight: 1.6 }}>
                                        Đội ngũ Ôn thi sinh viên từ nhân sự, chi biên soạn nội dung, lập trình viên, thiết kế và
                                        admin học tập luôn NHIỆT TÌNH, TÂM HUYẾT phục vụ sinh viên, là người bạn đồng hành trong
                                        học tập.
                                    </p>
                                </div>

                                <div style={{ marginBottom: 32 }}>
                                    <h3 style={{
                                        fontSize: '1.2em',
                                        color: '#12375a',
                                        marginBottom: 16,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 12
                                    }}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#ff3b3b">
                                            <path d="M9 21h6v-2h-6v2zM12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                        </svg>
                                        Chất Lượng
                                    </h3>
                                    <p style={{ color: '#56646f', lineHeight: 1.6 }}>
                                        Các khóa luyện luôn đảm bảo chương trình học và đề thi thật từng trường đại học. Sinh viên có
                                        thể làm quen với các dạng bài tập, câu hỏi lý thuyết để tăng tốc độ làm đề. Bằng ứng dụng
                                        CNTT sẽ giúp sinh viên học tập mọi lúc mọi nơi, trên nhiều thiết bị.
                                    </p>
                                </div>

                                <div>
                                    <h3 style={{
                                        fontSize: '1.2em',
                                        color: '#12375a',
                                        marginBottom: 16,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 12
                                    }}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#ff3b3b">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                        </svg>
                                        Con người
                                    </h3>
                                    <p style={{ color: '#56646f', lineHeight: 1.6 }}>
                                        OTSV team gồm các anh/chị không chỉ GIỎI CHUYÊN MÔN, KỸ NĂNG VĂN PHÒNG mà còn năng
                                        động và sáng tạo. Không ngừng học hỏi và vượt qua mọi giới hạn. Sẵn sàng tiếp nhận tích cực
                                        những đóng góp từ phía học viên và cải thiện nội dung hàng kỳ.
                                    </p>
                                </div>
                            </div>
                            <br />
                        </div>

                        {/* Development Journey Content */}
                        <div style={{
                            display: activeTab === 'CHẶNG ĐƯỜNG PHÁT TRIỂN' ? 'block' : 'none',
                            animation: 'fadeIn 0.5s ease',
                            marginBottom: 20
                        }}>
                            <div style={{ maxWidth: 800, margin: '0 auto' }}>
                                {[
                                    { year: '2014', text: 'Mở các lớp ôn luyện trực tiếp đầu tiên tại NEU' },
                                    { year: '2017', text: 'Phát triển, mở rộng thị trường theo hướng phần mềm luyện thi hiện đại, tiền thân là hocthongminh.com' },
                                    { year: '2019-2020', text: 'Mở rộng các chi nhánh (NEU, HUCE, UEH, UEL, TMU, HVTC,...) và đổi tên gọi chính thức là Ôn thi sinh viên vào ngày: 01/08/2019' },
                                    { year: '2021', text: 'Tận dụng cơ hội phát triển thương hiệu và vươn lên trở thành chuyên nghiệp' }
                                ].map((milestone, index) => (
                                    <div key={index} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 16,
                                        marginBottom: 24
                                    }}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#ff3b3b">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                        </svg>
                                        <div>
                                            <div style={{ color: '#12375a', fontWeight: 600, marginBottom: 4 }}>{milestone.year}</div>
                                            <div style={{ color: '#56646f' }}>{milestone.text}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <br />
                        </div>

                        {/* Culture Content */}
                        <div style={{
                            display: activeTab === 'VĂN HÓA' ? 'block' : 'none',
                            animation: 'fadeIn 0.5s ease',
                            marginBottom: 20
                        }}>
                            <div style={{ maxWidth: 800, margin: '0 auto' }}>
                                <div style={{
                                    position: 'relative',
                                    paddingTop: '56.25%',
                                    marginBottom: 32,
                                    borderRadius: 8,
                                    overflow: 'hidden'
                                }}>
                                    <iframe
                                        src="https://www.youtube.com/embed/NNYzsy1HFZY"
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            width: '100%',
                                            height: '100%',
                                            border: 0
                                        }}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>

                                <div>
                                    <p style={{ color: '#56646f', lineHeight: 1.6, marginBottom: 24 }}>
                                        Tổ chức và duy trì các hoạt động văn hóa giải trí sau những giờ làm việc căng thẳng, và là cầu
                                        nối, động viên tinh thần, gắn kết các thành viên. Môi trường làm việc trẻ trung, năng động, bình
                                        đẳng và hòn nhiên. Các hoạt động nổi bật:
                                    </p>
                                    <ul style={{ color: '#56646f', paddingLeft: 20 }}>
                                        <li style={{ marginBottom: 8 }}>Cắm trại</li>
                                        <li style={{ marginBottom: 8 }}>Họp team định kỳ</li>
                                        <li style={{ marginBottom: 8 }}>Đào tạo nội bộ</li>
                                    </ul>
                                </div>
                            </div>
                            <br />
                        </div>

                    </div>
                </section>

                {/* Featured Activities Section */}
                <section style={{ padding: '10px 0', background: '#fff' }}>
                    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
                        <h2 style={{
                            textAlign: 'center',
                            fontSize: '2em',
                            color: '#12375a',
                            marginBottom: 12,
                            fontWeight: 700
                        }}>
                            HOẠT ĐỘNG TIÊU BIỂU
                        </h2>
                        <p style={{
                            textAlign: 'center',
                            color: '#666',
                            marginBottom: 32
                        }}>
                            Đây là những sự kiện, hoạt động ghi dấu ấn của OTSV trong năm
                        </p>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: 24,
                            marginTop: 32
                        }}>
                            {/* Card 1 */}
                            <div style={{
                                background: '#fff',
                                borderRadius: 12,
                                overflow: 'hidden',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                transition: 'transform 0.3s ease',
                                cursor: 'pointer'
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-8px)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <Link href="#" style={{ textDecoration: 'none' }}>
                                    <div style={{ position: 'relative', paddingTop: '56.25%' }}>
                                        <img
                                            src="https://onthisinhvien.com/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fonthisinhvien.appspot.com%2Fimages%2F225137073-1709819237476-chungchithi.png&w=1920&q=75"
                                            alt="Featured activity 1"
                                            style={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </div>
                                    <div style={{ padding: '16px' }}>
                                        <h3 style={{
                                            fontSize: '1.1em',
                                            color: '#12375a',
                                            marginBottom: 8,
                                            fontWeight: 600
                                        }}>
                                            CÁC CHỨNG CHỈ CẦN THI TRONG NĂM NHẤT MÀ SINH VIÊN NÊN BIẾT
                                        </h3>
                                        <p style={{
                                            color: '#666',
                                            fontSize: '0.9em',
                                            margin: 0
                                        }}>
                                            Ngày 07/03/2024
                                        </p>
                                    </div>
                                </Link>
                            </div>

                            {/* Card 2 */}
                            <div style={{
                                background: '#fff',
                                borderRadius: 12,
                                overflow: 'hidden',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                transition: 'transform 0.3s ease',
                                cursor: 'pointer'
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-8px)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <Link href="#" style={{ textDecoration: 'none' }}>
                                    <div style={{ position: 'relative', paddingTop: '56.25%' }}>
                                        <img
                                            src="https://onthisinhvien.com/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fonthisinhvien.appspot.com%2Fimages%2F686543180-1652239498046-chinhphuca.png&w=1920&q=75"
                                            alt="Featured activity 2"
                                            style={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </div>
                                    <div style={{ padding: '16px' }}>
                                        <h3 style={{
                                            fontSize: '1.1em',
                                            color: '#12375a',
                                            marginBottom: 8,
                                            fontWeight: 600
                                        }}>
                                            Học bổng HL dành cho sinh viên giỏi các trường đại học
                                        </h3>
                                        <p style={{
                                            color: '#666',
                                            fontSize: '0.9em',
                                            margin: 0
                                        }}>
                                            Ngày 11/05/2022
                                        </p>
                                    </div>
                                </Link>
                            </div>

                            {/* Card 3 */}
                            <div style={{
                                background: '#fff',
                                borderRadius: 12,
                                overflow: 'hidden',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                transition: 'transform 0.3s ease',
                                cursor: 'pointer'
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-8px)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <Link href="#" style={{ textDecoration: 'none' }}>
                                    <div style={{ position: 'relative', paddingTop: '56.25%' }}>
                                        <img
                                            src="https://onthisinhvien.com/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fonthisinhvien.appspot.com%2Fimages%2F186128442-1757042973792-mungdaile29-nganha3.jpg&w=1920&q=75"
                                            alt="Featured activity 3"
                                            style={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </div>
                                    <div style={{ padding: '16px' }}>
                                        <h3 style={{
                                            fontSize: '1.1em',
                                            color: '#12375a',
                                            marginBottom: 8,
                                            fontWeight: 600
                                        }}>
                                            Lời ngỏ nhân ngày khai giảng – Tập thể Mentor HL gửi lời chúc đến sinh
                                        </h3>
                                        <p style={{
                                            color: '#666',
                                            fontSize: '0.9em',
                                            margin: 0
                                        }}>
                                            Ngày 05/09/2025
                                        </p>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        {/* View More Button */}
                        <div style={{ textAlign: 'right', marginTop: 24 }}>
                            <Link
                                href="#"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    color: '#12375a',
                                    textDecoration: 'none',
                                    fontSize: '0.9em',
                                    fontWeight: 600
                                }}
                            >
                                Xem thêm
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    );
}
