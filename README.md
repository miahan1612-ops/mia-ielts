# MIA IELTS – Vocabulary (web tĩnh, không cần đăng nhập)

Vite + React + TypeScript + Tailwind. Tiến độ học lưu trong trình duyệt (localStorage) của từng máy.

- Từ vựng: `public/data.json` (sinh từ dự án mia-ielts bằng `npm run seed:generate`).
- Đề kiểm tra: mỗi đề một file trong `src/tests/`, khai báo trong `src/tests/index.ts` (đề mới nhất đứng đầu).
- Chạy thử: `npm install`, rồi `npm run dev`.
- Đăng web: mỗi lần push lên nhánh `main`, GitHub Actions build và đăng lên GitHub Pages (`.github/workflows/pages.yml`).
