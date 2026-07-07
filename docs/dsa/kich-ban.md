# Kịch bản: ConnectMe Startup

> *"Mọi khái niệm khó nhằn về Cấu trúc Dữ liệu và Thuật toán (DSA) sẽ trở nên dễ hiểu khi bạn thấy nó giải quyết vấn đề thực tế."*

Chào mừng bạn đến với khóa học **DSA Mastery & System Design**! Xuyên suốt 30 ngày sắp tới, bạn sẽ không phải làm những bài tập vô tri trên bảng đen. Bạn sẽ nhập vai vào vị trí Kỹ sư Phần mềm tại một Startup công nghệ tên là **ConnectMe**.

## 🏢 Giới thiệu về ConnectMe

**ConnectMe** là một mạng xã hội thế hệ mới, tham vọng đánh bại Facebook và X (Twitter) bằng cách cung cấp trải nghiệm mượt mà, gợi ý bạn bè thông minh và đặc biệt là không bao giờ bị "sập" dù có hàng triệu người truy cập cùng lúc.

Tuy nhiên, đội ngũ sáng lập hiện tại chỉ toàn là những chuyên gia về Business và Marketing. Họ đã thuê một team outsource viết ra phiên bản MVP (Minimum Viable Product). Phiên bản này chạy được, nhưng kiến trúc bên dưới cực kỳ lỏng lẻo. 

Và bạn vừa được tuyển vào làm **Lead Backend Engineer**.

## 📉 Vấn đề hiện tại của hệ thống

Ngay trong tuần đầu tiên bạn đi làm, hàng loạt vấn đề nổ ra:
1. Mỗi khi có thêm người đăng ký, hệ thống phải quét toàn bộ Database bằng vòng lặp `for` để xem Email đã tồn tại chưa. Server mất 5 giây để đăng ký 1 user!
2. Tính năng News Feed bị đơ vì nó cố gắng load toàn bộ hàng triệu bài viết vào RAM của máy chủ.
3. Người dùng phàn nàn vì gõ tên bạn bè vào ô tìm kiếm mất quá lâu mới ra kết quả.
4. Một người nổi tiếng vừa đăng bài, hệ thống cố gắng gửi 100,000 thông báo cùng lúc làm sập máy chủ.
5. CEO muốn làm tính năng "Bạn chung (Mutual Friends)", nhưng câu lệnh SQL `JOIN` nhiều bảng làm Database bị treo.

## 🦸 Nhiệm vụ của bạn

Xuyên suốt 4 tuần học, tương đương 4 Giai đoạn phát triển (Milestones) của ConnectMe, bạn sẽ phải dùng **Cấu trúc Dữ liệu**, **Thuật toán** và **System Design** để cứu hệ thống.

- **Tuần 1 (Foundation):** Sửa lại những nền móng căn bản. Thay thế Array bằng Hash Map, áp dụng Stack cho tính năng Undo, dùng Queue để xử lý Thông báo.
- **Tuần 2 (Scale):** Kết hợp Binary Search, B-Tree, Heaps và Graphs để hệ thống chịu được tải 1 triệu người dùng.
- **Tuần 3 (Intelligence):** Xây dựng bộ lọc Spam (String Matching), Caching, Rate Limiter và công cụ Gợi ý nội dung thông minh.
- **Tuần 4 (Resilience):** Hệ thống lớn luôn có thể bị sập do phần cứng. Bạn sẽ học cách thiết kế Kiến trúc phân tán, Load Balancing, và Replication để hệ thống "bất tử".

## 🎮 Cách học hiệu quả

Mỗi ngày, bạn sẽ nhận được một **"Tình huống ConnectMe"**.
1. Đọc tình huống để hiểu bài toán kinh doanh.
2. Học khái niệm DSA cốt lõi (Lý thuyết).
3. Đọc và gõ lại phần **Code Implementation** (Thực hành).
4. Xem phần System Design để hiểu thuật toán đó được áp dụng vào Database/Kiến trúc lớn như thế nào.
5. Làm **Thử Thách (LeetCode)** để củng cố kỹ năng phỏng vấn.

Bạn đã sẵn sàng để trở thành người hùng cứu cánh cho ConnectMe chưa? 
Hãy bắt đầu với [Ngày 1: Hash Map & User Registration](/dsa/tuan-1/day-1)!
