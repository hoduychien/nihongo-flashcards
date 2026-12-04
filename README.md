# Nihongo Studio — Website Học Từ Vựng, Ngữ Pháp, Kaiwa & Kanji Tiếng Nhật

Website học tiếng Nhật theo **chủ đề & bài học**, tích hợp **Supabase Auth (Đăng nhập Google)** + **Supabase PostgreSQL Cloud Sync**, sẵn sàng deploy lên **Vercel**.

## Tính năng chính
- **Trọn bộ 25 bài Minna no Nihongo 1 (JLPT N5)**: ~725 từ vựng có sticker minh họa, ví dụ câu theo ngữ pháp từng bài, giải thích ngữ pháp chi tiết, và 25 bài **Kaiwa luyện nói** (có chế độ Đóng vai & phát âm tự động).
- **Trọn bộ 103 chữ Kanji N5**: Hán Việt, Onyomi, Kunyomi, phân tích bộ thủ, câu chuyện cách nhớ, từ vựng liên quan + Flashcards 3D + Quiz.
- **Đăng nhập Google & Đồng bộ Cloud qua Supabase**: Tự động đồng bộ tiến độ từ vựng, Kanji và chủ đề tự thêm giữa mọi thiết bị.
- **Mở rộng dễ dàng**: Thêm chủ đề, bài học, từ vựng, chữ Kanji trực tiếp trên UI (hỗ trợ tìm logo từ `svgl.app` & dán link Flaticon) hoặc Import/Export JSON.

---

## Hướng dẫn cấu hình Supabase + Google Login + Deploy Vercel

### Bước 1: Tạo Database trên Supabase
1. Đăng nhập [Supabase Dashboard](https://supabase.com/dashboard) và tạo một Project mới.
2. Vào **SQL Editor → New Query**, dán toàn bộ nội dung file [`supabase/schema.sql`](./supabase/schema.sql) và bấm **Run** để tạo bảng `user_learning_data` kèm chính sách bảo mật **Row Level Security (RLS)**.
3. Vào **Project Settings → API**, copy 2 giá trị:
   - `Project URL` (`VITE_SUPABASE_URL`)
   - `anon public key` (`VITE_SUPABASE_ANON_KEY`)

### Bước 2: Bật Đăng nhập Google trên Supabase Auth
1. Trong [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials), tạo **OAuth 2.0 Client ID** (loại *Web application*).
2. Tại **Authorized redirect URIs**, thêm Callback URL của Supabase:
   `https://<your-project-ref>.supabase.co/auth/v1/callback`
3. Vào **Supabase Dashboard → Authentication → Providers → Google**:
   - Bật **Enable Sign in with Google**
   - Dán **Client ID** và **Client Secret** từ Google Cloud vào rồi bấm **Save**.
4. Vào **Supabase Dashboard → Authentication → URL Configuration**:
   - **Site URL**: `https://<ten-app-cua-ban>.vercel.app`
   - **Redirect URLs**: thêm cả `http://localhost:5173` (để test local) và `https://<ten-app-cua-ban>.vercel.app/**`.

### Bước 3: Chạy Local
Tạo file `.env` ở thư mục gốc (xem mẫu `.env.example`):
```env
VITE_SUPABASE_URL=https://<your-project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-key>
```
Sau đó chạy:
```bash
npm install
npm run dev
```

### Bước 4: Deploy lên Vercel
1. Đẩy mã nguồn lên GitHub / GitLab / Bitbucket.
2. Vào [Vercel Dashboard](https://vercel.com/new) → **Import** repository.
3. Trong mục **Environment Variables**, thêm 2 biến:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Bấm **Deploy** (file `vercel.json` đã được cấu hình sẵn SPA rewrite cho Vite).
