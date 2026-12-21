# Hướng dẫn: RSVP và nhạc nền

Mọi nội dung của thiệp nằm trong `js/config.js`. Sau mỗi lần sửa, mở thử thiệp trên máy rồi mới đẩy lên mạng:

```bash
cd chau-wedding
python3 -m http.server 8000
# mở http://localhost:8000
```

---

## 1. RSVP: tạo form xác nhận tham dự

Nút **Xác nhận · RSVP** trên thiệp mở một Google Form. Khách điền tên, có đi hay không, đi mấy người, là khách nhà gái hay nhà trai, và lời chúc. Mọi câu trả lời tự đổ vào một Google Sheet.

### Cách A: tạo tự động bằng script (khoảng 2 phút)

1. Đăng nhập tài khoản Google sẽ quản lý danh sách khách.
2. Mở <https://script.google.com> và bấm **Dự án mới**.
3. Xoá đoạn code mẫu, dán toàn bộ nội dung file `tools/rsvp-form.gs`, rồi bấm biểu tượng lưu.
4. Ở ô chọn hàm phía trên, chọn `taoFormRSVP` và bấm **Chạy** (▶).
5. Google hỏi quyền truy cập. Chọn tài khoản của bạn, bấm **Nâng cao**, rồi **Đi tới dự án (không an toàn)** và **Cho phép**. Cảnh báo này xuất hiện vì script do chính bạn tạo, chưa qua Google duyệt.
6. Khi chạy xong, mở **Nhật ký thực thi** ở dưới. Bạn sẽ thấy ba đường link:
   - **Link gửi khách**, dạng `https://forms.gle/...`. Đây là link dán vào thiệp.
   - **Link sửa form**, để đổi câu hỏi nếu cần.
   - **Bảng tính câu trả lời**.
7. Mở link sửa form và kiểm tra góc trên bên phải. Nếu có nút **Xuất bản**, bấm vào để form bắt đầu nhận câu trả lời.

### Cách B: tạo bằng tay

1. Vào <https://forms.google.com> và tạo **Biểu mẫu trống**.
2. Đặt tiêu đề, ví dụ "RSVP · Đám cưới Hà Châu & Arnav · 25.02.2027".
3. Thêm các câu hỏi, viết cả hai thứ tiếng:
   - **Họ và tên · Full name**: Trả lời ngắn, bắt buộc.
   - **Quý khách có tham dự không? · Will you attend?**: Trắc nghiệm, bắt buộc, hai lựa chọn "Có, tôi sẽ tham dự · Yes, I will attend" và "Rất tiếc, tôi không thể tham dự · Sorry, I can't make it".
   - **Số người tham dự · Number of guests**: Trả lời ngắn. Bấm ⋮, chọn **Xác thực câu trả lời**, rồi chọn Số, Từ 1 đến 10.
   - **Quý khách là khách của · You are a guest of**: Trắc nghiệm, gồm Nhà gái, Nhà trai, Bạn của cô dâu chú rể.
   - **Lời chúc, ghi chú · Wishes and notes**: Đoạn văn.
4. Trong **Cài đặt**, tắt **Thu thập địa chỉ email** để khách không phải đăng nhập.
5. Bấm **Xuất bản** (hoặc **Gửi**), chọn biểu tượng 🔗, tích **Rút gọn URL** và **Sao chép**.

### Gắn link vào thiệp

Mở `js/config.js`, tìm mục `rsvp` và dán link vào `url`:

```js
rsvp: {
  deadline: { vi: "10/02/2027", en: "February 10, 2027" },   // hạn xác nhận
  url: "https://forms.gle/xxxxxxxxxxxx",                      // ← dán link vào đây
  phone: "",                                                 // "" = ẩn nút gọi điện
  email: "",
},
```

Đặt `url: ""` thì nút RSVP sẽ ẩn đi. Nút gọi điện đang ẩn; muốn hiện lại thì điền số vào `phone`. Nhớ kiểm tra hạn xác nhận.

**Kiểm tra:** mở thiệp trong một cửa sổ ẩn danh, bấm nút **Xác nhận · RSVP**, gửi thử một câu trả lời. Nếu form đòi đăng nhập hoặc báo "không nhận câu trả lời", xem lại bước Xuất bản và tắt thu thập email. Xoá câu trả lời thử trong tab **Câu trả lời** sau khi kiểm tra xong.

### Xem và theo dõi câu trả lời

- **Xem nhanh:** mở form và chọn tab **Câu trả lời**. Mục **Tóm tắt** có biểu đồ số người đi và không đi. Mục **Cá nhân** cho xem từng người.
- **Xem dạng bảng:** trong tab **Câu trả lời**, bấm **Xem trong Trang tính** (hoặc **Liên kết với Trang tính** nếu tạo bằng tay). Mỗi khách là một dòng: thời gian gửi, tên, có đi không, số người, khách của bên nào, ghi chú.
- **Đếm tổng số khách:** trong Google Sheet, gõ vào một ô trống:

  ```
  =SUMIFS(D:D; C:C; "Có*")        tổng số người sẽ đến
  =COUNTIF(C:C; "Có*")            số phản hồi "Có"
  =COUNTIF(C:C; "Rất tiếc*")      số phản hồi "Không"
  ```

  Cột C là câu "có tham dự không", cột D là số người. Nếu Sheet báo lỗi công thức, thay dấu `;` bằng dấu `,`. Khách chọn "Có" mà bỏ trống số người sẽ được tính là 0, nên hãy lướt qua cột D.
- **Nhận email khi có người trả lời:** trong tab **Câu trả lời**, bấm ⋮ và chọn **Nhận thông báo qua email về các câu trả lời mới**.
- **Đóng form sau hạn:** trong tab **Câu trả lời**, tắt **Chấp nhận câu trả lời**. Bạn có thể ghi kèm một lời nhắn cho người mở form muộn.
- **Tải về:** bấm ⋮ trong tab **Câu trả lời** và chọn **Tải câu trả lời xuống (.csv)** để mở bằng Excel.

Tên nút trong Google Forms có thể hơi khác tuỳ phiên bản, nhưng vị trí thì giống như trên.

---

## 2. Nhạc nền

Thiệp đang dùng `assets/audio/wedding-theme.mp3`. Đây là một bản piano và dàn dây soạn riêng cho thiệp, giọng Rê trưởng, dài khoảng 2 phút 30 giây, nên không vướng bản quyền. Nhạc bắt đầu khi khách chạm vào phong bì và tự lặp lại. Khách có thể bật hoặc tắt bằng nút nhạc ở góc màn hình. Trình duyệt không cho tự phát nhạc trước khi khách chạm, nên nhạc không thể phát ngay khi vừa mở link.

### Thay bằng bài khác

1. Chuẩn bị file **MP3**, tốt nhất dưới 3 MB để khách mở bằng 4G không phải chờ. Một bài 2 đến 3 phút ở 128 kbps là vừa.
2. Nếu file quá nặng, nén lại. Dùng ffmpeg:

   ```bash
   ffmpeg -i bai-goc.mp3 -b:a 128k -ac 2 assets/audio/bai-moi.mp3
   ```

   Hoặc dùng một trang chuyển đổi MP3 trực tuyến, chọn 128 kbps.
3. Chép file vào thư mục `assets/audio/`. Đặt tên không dấu, không khoảng trắng, ví dụ `bai-moi.mp3`.
4. Mở `js/config.js` và sửa dòng `music`:

   ```js
   music: "assets/audio/bai-moi.mp3",
   ```

5. Mở thử thiệp, chạm vào phong bì và nghe. Trên iPhone, kiểm tra cả khi gạt nút im lặng.

Muốn tắt hẳn nhạc thì đặt `music: ""`. Nút nhạc sẽ tự ẩn.

**Lưu ý bản quyền:** thiệp đăng trên GitHub Pages, Netlify hay Cloudflare là trang công khai. Dùng bài hát có bản quyền mà chưa xin phép có thể bị yêu cầu gỡ. Link YouTube, Spotify hay Zing MP3 không dùng được, thiệp cần file MP3 thật.

### Dựng lại hoặc chỉnh bản nhạc gốc

Bản nhạc được tạo bằng `tools/compose_music.py`. Giai điệu nằm trong các danh sách `MEL_A`, `MEL_A2`, `MEL_B`, mỗi nốt là một cặp (số nốt MIDI, số phách). Tempo là `BPM`. Đầu file ghi cách cài và lệnh chạy:

```bash
pip install tinysoundfont lameenc numpy
curl -LO https://raw.githubusercontent.com/mrbumpy409/GeneralUser-GS/main/GeneralUser-GS.sf2
python tools/compose_music.py GeneralUser-GS.sf2 assets/audio/wedding-theme.mp3
```

Nếu `tinysoundfont` báo lỗi cài `pyaudio`, thêm `--no-deps` vào lệnh cài của gói đó.

---

## 3. Sửa nội dung song ngữ

Phần lớn chữ trong `js/config.js` viết theo dạng:

```js
{ vi: "Đón khách", en: "Guest reception" }
```

Tiếng Việt hiển thị trước, tiếng Anh nằm ngay bên dưới, chữ nghiêng nhỏ hơn. Muốn xuống dòng thì gõ `\n`. Viết một chuỗi thường như `"17:30"` thì dòng đó chỉ hiện một lần.
