# Học HSK 1–2 · Ứng dụng tự học tiếng Trung (iOS PWA & Web Offline)

Ứng dụng tự học tiếng Trung chuẩn **HSK 2.0** (307 từ, 37 điểm ngữ pháp, 24 bài tình huống, 24 bài đọc ngắn chạm tra từ, luyện viết 2.640 nét, phòng thu phân tích thanh điệu, thẻ nhớ SRS và đề thi thử chuẩn HSK 1–2).

## Cài làm App trên iPhone / iPad (iOS nội bộ · Chạy 100% Offline)

1. Mở đường link GitHub Pages của bạn bằng trình duyệt **Safari** trên iPhone / iPad.
2. Bấm biểu tượng **Chia sẻ (Share)** — hình ô vuông có mũi tên hướng lên `⬆`.
3. Cuộn xuống chọn **Thêm vào Màn hình chính (Add to Home Screen)** → bấm **Thêm**.
4. Mở ứng dụng từ biểu tượng ấn triện **`汉`** trên Màn hình chính để học toàn màn hình, dùng được Micro và chạy 100% offline.

> Xem thêm hướng dẫn chi tiết cài giọng đọc Quan thoại iOS (`Tingting`) và sao lưu dữ liệu trong [HUONG-DAN-CAI-IOS.txt](HUONG-DAN-CAI-IOS.txt).

## Phát triển & Đóng gói lại bản 1 tệp offline

Sau khi sửa mã nguồn, chạy lệnh sau bằng Node.js để kiểm định toàn bộ dữ liệu và tạo lại `HocHSK.html`:

```bash
node Build.js
```
