# Bling Park

Game học lại toàn bộ ngữ pháp tiếng Anh từ nền tảng, trong một công viên giải trí về đêm. Mỗi bài học xong thắp sáng một chiếc đèn. 148 bài trong 35 chương, tất cả là trắc nghiệm.

| Phần | Chương |
| --- | --- |
| A. Nền tảng | Từ loại và câu, Be và have, Danh từ, Mạo từ, Lượng từ, Đại từ, Tính từ và trạng từ |
| B. Các thì | Hiện tại (đơn, tiếp diễn, hoàn thành, hoàn thành tiếp diễn), Quá khứ (đơn, tiếp diễn, hoàn thành, hoàn thành tiếp diễn), Tương lai (đơn, tiếp diễn, hoàn thành, hoàn thành tiếp diễn), Tổng ôn 12 thì, Câu hỏi |
| C. Cấu trúc | Giới từ, So sánh, Động từ khuyết thiếu, V-ing và to V, Câu điều kiện, Câu bị động, Cụm động từ |
| D. Nâng cao | Mệnh đề quan hệ, Câu tường thuật, Mệnh đề phụ, Nối câu, Suy đoán và tiếc nuối, Câu giả định, Nhấn mạnh và đảo ngữ |

## Cách học

Đi theo thứ tự A → B → C → D. Bài C.V.2 là bài 2 của chương V trong phần C.

1. Đọc 5 thẻ ngắn, sau mỗi thẻ trả lời một câu.
2. Đọc một đoạn văn dùng đúng điểm ngữ pháp đó, có thể bấm nghe.
3. Luyện tập 5 câu, rồi làm quiz 10 câu. Đúng 5, 7, 9 câu được 1, 2, 3 sao.
4. Cuối chương có bài kiểm tra 10 câu, cuối phần có bài thi 20 câu. Đạt từ 80%.
5. Tab **Sổ ngữ pháp** để tra công thức và ôn lại những câu từng làm sai.

## Mở game

Mở file `index.html`. Không cần cài gì và không cần mạng. Nút nghe dùng giọng đọc tiếng Anh có sẵn của máy hoặc trình duyệt.

## Cấu trúc code

```
index.html          khung trang và danh sách script
assets/fonts        phông Baloo 2
styles              màu, hình vẽ, trang chủ, màn học
src/core            ngẫu nhiên, lưu tiến độ, âm thanh, giọng đọc, danh sách bài
src/kit             câu hỏi trắc nghiệm và cú pháp của thẻ bài học
src/art             đèn, trò chơi, đom đóm Bling, cảnh công viên
src/lessons         levels.js và mỗi chương một file
src/app             trang chủ, màn học, quiz và bài thi, điều hướng
```

Thứ tự bài học là thứ tự thẻ `<script>` trong `index.html`.

### Thêm hoặc sửa bài

- Mỗi file trong `src/lessons` gọi `defineChapter(...)` cho một chương, thường 5 bài. Phần B có mỗi thì một chương nên số bài thay đổi từ 2 đến 7. Cú pháp của thẻ được mô tả ở đầu `src/kit/markup.js`.
- Thêm chương: tạo file rồi thêm một thẻ `<script>` vào đúng chỗ trong `index.html`.
- Không đổi `id` của bài và chương đã có, vì sao được lưu theo `id`.
- Mỗi lần cập nhật, tăng số `?v=` ở mọi link trong `index.html` để trình duyệt tải file mới.

## Giấy phép

Hình vẽ được làm riêng cho game này. Phông Baloo 2 có giấy phép SIL Open Font License, xem `assets/fonts/baloo-2-LICENSE.txt`.
