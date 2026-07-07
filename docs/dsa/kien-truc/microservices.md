# Microservices Layer (Tầng Nghiệp Vụ)

> 💡 **Khái niệm**: Microservices là việc chia cắt một khối mã nguồn khổng lồ (Monolith) thành hàng tá các Dịch vụ (Services) nhỏ bé, độc lập. Mỗi dịch vụ tự quản lý Code riêng, Database riêng, và hoạt động như một công ty thu nhỏ trong hệ sinh thái ConnectMe.

## 1. Tại sao ConnectMe dùng Microservices?

Khi Team kỹ sư lên tới 100 người. Nếu code chung 1 cục Monolith:
- Gộp Code (Merge Conflict) liên tục.
- Team Chat làm lỗi một dòng code -> Toàn bộ App bị Crash, tính năng Đăng Bài cũng chết theo.
- Tính năng Feed cần scale lên 50 máy chủ vì lượng đọc cao. Nhưng tính năng Profile chỉ cần 2 máy chủ. Nếu dùng Monolith, ta phải copy toàn bộ cục code bự chảng ra 50 máy chủ (Cực kỳ tốn RAM/CPU vô ích).

**Giải pháp Microservices:**
- Chia thành: `Feed Service`, `User Service`, `Chat Service`, `Notification Service`.
- Nếu Chat chết, người dùng vẫn xem Feed bình thường (Khả năng chịu lỗi - Fault Isolation).
- Team Feed có thể code bằng `Go` (chạy siêu nhanh), Team AI gợi ý có thể code bằng `Python`. Độc lập công nghệ!

---

## 2. Bài toán giao tiếp (Inter-Service Communication)

Các dịch vụ giờ đây nằm ở các máy chủ khác nhau. Chúng nói chuyện với nhau bằng cách nào?

### Giao tiếp Đồng bộ (Synchronous)
Dùng HTTP/REST hoặc **gRPC**.
- *Tình huống:* User Service cần lấy thông tin Avatar của User A từ Media Service. Nó sẽ gọi API `GET` chờ Media Service trả kết quả rồi mới đi tiếp.
- *Nhược điểm:* Nếu Media Service bị đơ, User Service cũng phải đứng chờ (Blocking). Gây ra hiệu ứng Domino sập toàn hệ thống.

### Giao tiếp Bất đồng bộ (Asynchronous) - Sức mạnh của Queue
Dùng **Message Broker (RabbitMQ / Kafka)**. Dựa trên mô hình **Pub/Sub (Publish/Subscribe)**.
- *Tình huống:* Người dùng vừa Đăng bài viết (Post Service). Cần làm 3 việc: Gửi thông báo cho Follower, Chạy AI lọc từ cấm, Cập nhật thống kê.
- Nếu gọi Đồng bộ 3 dịch vụ trên, User phải chờ 10 giây mới thấy bài đăng thành công.
- *Giải pháp Pub/Sub:* Post Service chỉ cần gửi 1 tin nhắn duy nhất vào `Kafka Queue` mang tên "Event: Post_Created". Trả về HTTP 200 cho người dùng liền (Mất 0.1s).
- Lúc này, Notification Service, AI Service, và Analytics Service đang "Lắng nghe" (Subscribe) Kafka Queue đó. Tụi nó sẽ tự động lấy tin nhắn đó về xử lý từ từ ở Background. 
- *Kết quả:* Hệ thống rời rạc hoàn toàn (Decoupled), Scale không giới hạn!

---

## 3. Quản trị Dữ Liệu Phân Tán (Distributed Data)

Luật lớn nhất của Microservices: **Không Service nào được phép chọc trực tiếp vào Database của Service khác!**

Nhưng nếu Feed Service muốn hiển thị bài viết kèm Tên và Avatar của người đăng (Nằm bên Database của User Service) thì phải làm sao? Lệnh `JOIN` trong SQL bị vô hiệu hóa (Vì 2 DB nằm ở 2 máy khác nhau).

### Giải pháp 1: API Composition
Feed Service lấy ra danh sách 10 bài viết (Có chứa `user_id = 123`). Nó gọi API sang User Service hỏi "Cho xin thông tin của ID 123". Xong nó trộn (Merge) kết quả lại rồi trả về Client. 

### Giải pháp 2: CQRS (Command Query Responsibility Segregation)
Nếu gộp API quá chậm. Ta tách hẳn quá trình Ghi (Command) và Đọc (Query).
- Tạo ra một Database "Đọc" (View Database) chuyên chứa dữ liệu đã được Trộn sẵn. 
- Khi có thay đổi bên User Service, nó ném một Event qua Kafka. View Database đọc Event đó và tự động cập nhật Avatar mới.

### Saga Pattern (Giao dịch phân tán)
Khi đăng ký tài khoản cần tạo User (User Service) và tặng Tiền (Wallet Service). Nếu tạo User thành công nhưng tặng tiền lỗi thì làm sao Rollback (Undo) cái User kia lại?
Saga Pattern sử dụng cấu trúc **Stack** hoặc State Machine (Máy trạng thái - Đồ thị) để lưu lại các bước đã làm. Nếu bước 3 lỗi, nó sẽ chạy hàm "Bù trừ" (Compensating Transaction) lùi lại xóa kết quả của bước 2 và bước 1.

## 4. Tóm tắt
Tầng Microservices là nơi mà các thuật toán như **Topological Sort, Hàng đợi (Queue), Đồ thị trạng thái** tỏa sáng rực rỡ nhất để giải quyết các bài toán về luồng dữ liệu bất đồng bộ và đồng bộ hóa trạng thái (State Synchronization) trên môi trường mạng phi tập trung.
