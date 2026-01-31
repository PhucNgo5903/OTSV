// File: components/Layout.tsx
import Link from 'next/link';
import React from 'react';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { logout } from '../slices/authSlice';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        padding: '12px 48px',
        borderBottom: '1px solid #ddd',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <img src="/logo.png" alt="Logo" style={{ height: 40 }} />
            <span style={{ color: '#f5222d', fontWeight: 'bold' }}>Ôn thi nhận, Kết quả cao</span>
          </Link>

        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <nav style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <Link href="/" style={{ fontWeight: 500, textDecoration: 'none', color: '#2f3f5dff' }}>TRANG CHỦ</Link>
            <Link href="/courses" style={{ fontWeight: 500, textDecoration: 'none', color: '#2f3f5dff' }}>KHÓA HỌC</Link>
            <Link href="/activities" style={{ fontWeight: 500, textDecoration: 'none', color: '#2f3f5dff' }}>KÍCH HOẠT</Link>
            <Link href="/cart" style={{ textDecoration: 'none' }}>
              <span style={{ fontSize: 24 }}>🛒</span>
            </Link>
          </nav>
          {user ? (
            <>
              <span>Xin chào, {user.name}</span>
              <button
                onClick={() => dispatch(logout())}
                style={{
                  padding: '8px 16px',
                  cursor: 'pointer',
                  background: '#fff',
                  border: '1px solid #f5222d',
                  color: '#f5222d',
                  borderRadius: 4
                }}
              >
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <Link href="/login" style={{
                padding: '8px 16px',
                border: '1px solid #f5222d',
                color: '#f5222d',
                borderRadius: 4,
                textDecoration: 'none'
              }}>
                ĐĂNG NHẬP
              </Link>
              <Link href="/register" style={{
                padding: '8px 16px',
                background: '#f5222d',
                color: '#fff',
                borderRadius: 4,
                textDecoration: 'none'
              }}>
                ĐĂNG KÝ
              </Link>
            </>
          )}
        </div>
      </header>

      <main style={{ padding: 20, flex: 1 }}>{children}</main>

      <footer style={{
        background: 'rgba(221, 225, 236, 1)',
        padding: '30px 0 0',
        borderTop: '1px solid #eee'
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 40,
            marginBottom: 40
          }}>
            {/* Information Column */}
            <div>
              <h3 style={{ fontSize: '1.2em', color: '#12375a', marginBottom: 20, fontWeight: 600 }}>THÔNG TIN</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, color: '#666' }}>
                <div>Email: info@onthisinhvien.com</div>
                <div>Hotline: 02473 010 929</div>
                <div>Giờ làm việc: 8h00 - 11h30, 14h - 17h30</div>
                <div>Địa chỉ: Số 69, ngõ 40 Tạ Quang Bửu, Q.Hai Bà Trưng, TP. Hà Nội</div>
              </div>
            </div>

            {/* Features Column */}
            <div>
              <h3 style={{ fontSize: '1.2em', color: '#12375a', marginBottom: 20, fontWeight: 600 }}>TIỆN ÍCH</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {['Trang chủ', 'Khóa học', 'Tuyển dụng', 'Đề thi', 'Tin tức'].map(item => (
                  <Link key={item} href="#" style={{ color: '#666', textDecoration: 'none' }}>{item}</Link>
                ))}
              </div>
            </div>

            {/* Policies Column */}
            <div>
              <h3 style={{ fontSize: '1.2em', color: '#12375a', marginBottom: 20, fontWeight: 600 }}>CHÍNH SÁCH</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  'Những câu hỏi thường gặp',
                  'Bộ quy tắc hành xử của mentor và học viên',
                  'Chính sách chung',
                  'Chính sách bảo mật thông tin',
                  'Hướng dẫn kích hoạt khóa học',
                  'Chính sách hoàn trả học phí',
                  'Vi phạm chính sách'
                ].map(item => (
                  <Link key={item} href="#" style={{ color: '#666', textDecoration: 'none' }}>{item}</Link>
                ))}
              </div>
            </div>

            {/* Cooperation Column */}
            <div>
              <h3 style={{ fontSize: '1.2em', color: '#12375a', marginBottom: 20, fontWeight: 600 }}>HỢP TÁC & LIÊN KẾT</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  'Shopee UEL',
                  'Shopee NEU',
                  'Shopee VPP',
                  'Shopee TMU, HVTC',
                  'Shopee HUCE'
                ].map(item => (
                  <Link key={item} href="#" style={{ color: '#666', textDecoration: 'none' }}>{item}</Link>
                ))}
                <Link href="#" style={{ display: 'block', maxWidth: 200 }}>
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Shopee_logo.svg/1442px-Shopee_logo.svg.png"
                    alt="Get it on Google Play"
                    style={{ width: '30%', height: 'auto' }}
                  />
                </Link>
              </div>
            </div>

            {/* App Download Column */}
            <div>
              <h3 style={{ fontSize: '1.2em', color: '#12375a', marginBottom: 20, fontWeight: 600 }}>TẢI APP</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <Link href="#" style={{ display: 'block', maxWidth: 200 }}>
                  <img
                    src="https://play.google.com/intl/en_us/badges/images/generic/en_badge_web_generic.png"
                    alt="Get it on Google Play"
                    style={{ width: '100%', height: 'auto' }}
                  />
                </Link>
                <Link href="#" style={{ display: 'block', maxWidth: 200 }}>
                  <img
                    src="https://developer.apple.com/app-store/marketing/guidelines/images/badge-download-on-the-app-store.svg"
                    alt="Download on the App Store"
                    style={{ width: '100%', height: 'auto' }}
                  />
                </Link>
                <p style={{ fontSize: '1.2em', color: '#12375a', fontWeight: 600 }}>Kết nối với chúng tôi</p>
                {/* Social Media Links */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 20,
                  marginBottom: 20
                }}>
                  {[
                    {
                      icon: 'youtube',
                      url: '#',
                      color: '#FF0000',
                      svg: 'M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z M9.75 15.02V8.48l6.35 3.27z'
                    },
                    {
                      icon: 'facebook',
                      url: '#',
                      color: '#1877F2',
                      svg: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'
                    },
                    {
                      icon: 'tiktok',
                      url: '#',
                      color: '#000000',
                      svg: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'
                    },
                    {
                      icon: 'instagram',
                      url: '#',
                      color: '#E4405F',
                      svg: 'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z'
                    }
                  ].map(social => (
                    <Link
                      key={social.icon}
                      href={social.url}
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: 'white',
                        border: '1px solid #eee',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: social.color,
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                      }}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill={social.color}
                      >
                        <path d={social.svg} />
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ background: '#253768ff', color: '#b5baceff', textAlign: 'center', padding: '20px 0' }}>
          <p>@2013 - Công ty Cổ phần Đầu tư và Phát triển Koolsoft</p>
          <p style={{ marginTop: 8 }}>Giấy chứng nhận đăng ký doanh nghiệp số 0106353044, cấp bởi Sở kế hoạch và đầu tư TP.Hà Nội</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
