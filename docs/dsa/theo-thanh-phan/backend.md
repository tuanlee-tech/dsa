# DSA Trong Backend (Node.js/Python/Go)

> 💡 **Khái niệm**: Backend là nơi xử lý Logic nghiệp vụ (Business Logic) và Quản lý dữ liệu. Nếu Frontend quyết định FPS, thì Backend quyết định **Throughput (Thông lượng)** và **Latency (Độ trễ)**. Áp dụng DSA sai ở Backend sẽ làm sập Server khi có lượng người dùng lớn (Scale).

## 1. Ứng dụng Cấu trúc dữ liệu cơ bản

### Hash Map (Từ khóa sinh tồn)
Hash Map là cấu trúc dữ liệu được gọi tên nhiều nhất ở Backend.
- **In-memory Cache (Redis/Memcached):** Để giảm tải cho Database (Tốc độ đọc đĩa cứng tính bằng Mili-giây), Backend lưu dữ liệu hay dùng vào RAM (Tốc độ tính bằng Nano-giây). Redis chính là một Hash Map khổng lồ trên RAM.
- **Session Management:** Lưu trữ phiên đăng nhập của người dùng: `Map<SessionID, UserInfo>`. O(1) kiểm tra User có hợp lệ không ở mỗi Request.

### Queue & Task Processing
- **Message Broker (RabbitMQ/Kafka/SQS):** Khi Backend nhận một yêu cầu tốn thời gian (Ví dụ: Encode Video 10 phút, Gửi Email cho 1 triệu người). Ta KHÔNG THỂ bắt User đợi 10 phút mới phản hồi HTTP 200. 
- **Giải pháp:** Backend quăng yêu cầu đó vào một cái **Queue**, trả về HTTP 202 (Accepted) ngay lập tức cho User. Một cụm Server khác (Worker) sẽ từ từ `dequeue()` lấy việc ra làm.

---

## 2. Các Thuật Toán Xử Lý Dữ Liệu (Data Processing)

### Sắp xếp (Sorting)
- Đa số việc sắp xếp đều được nhường cho Database (dùng `ORDER BY`). Nhưng đôi khi Backend phải tự làm (Ví dụ trộn dữ liệu từ 2 API khác nhau, API Spotify và API YouTube).
- Thuật toán **Quick Sort** (Mặc định trong các ngôn ngữ) hoặc **Merge Sort** (Nếu muốn Stable, giữ nguyên thứ tự cũ của các phần tử bằng nhau) được sử dụng.
- **Top K Problem (Heap):** Lấy Top 10 sản phẩm bán chạy nhất trong số 1 triệu sản phẩm. Backend dùng **Min Heap (Kích thước 10)** chạy mất `O(N log 10) ~ O(N)`. Nhanh hơn hàng trăm lần so với việc `sort()` mảng 1 triệu rồi cắt 10 cái đầu `O(N log N)`.

### Thuật toán Đồ thị (Graph & Tree)
- **Authentication & Authorization:** Hệ thống phân quyền RBAC (Role-Based Access Control). Admin có quyền của Manager, Manager có quyền của User. Cây phân cấp (Tree) kiểm tra xem user này có quyền X không.
- **Routing & API Gateway:** Cây Tiền tố (**Trie / Radix Tree**). Các framework như Gin (Golang) hay Express (Node.js) sử dụng Radix Tree để tra cứu xem URL `/users/123/posts` khớp với Controller nào một cách siêu tốc O(L) - L là độ dài URL.

---

## 3. Kiến trúc Đồng Thời (Concurrency & Rate Limiting)

### Thuật toán Rate Limiting (Giới hạn truy cập)
Để chống Hacker DDoS hoặc User spam API, Backend phải chặn nếu 1 IP gọi API quá 100 lần/phút.
Các thuật toán được dùng:
- **Token Bucket / Leaky Bucket:** Sử dụng Queue.
- **Sliding Window Log:** Sử dụng Sorted Set (Redis) hoặc Array.

### Thuật toán Băm Phân Tán (Consistent Hashing)
Khi ứng dụng của bạn to ra, 1 cục Database không chứa nổi, bạn phải mua 10 cục Database (Sharding).
- Làm sao biết User A phải lưu vào Cục DB nào? 
- Dùng phép toán `Hash(UserA_ID) % 10 = DB_3`.
- Nhưng nếu Cục DB 10 bị cháy, còn 9 cục. Phép toán % 9 sẽ làm LOẠN TOÀN BỘ dữ liệu. 
- **Giải pháp:** Dùng Vòng tròn băm (Consistent Hashing - BST/Binary Search) giúp thêm/bớt Server mà chỉ ảnh hưởng 1/N dữ liệu.

## 4. Tóm tắt
Backend Developer không chỉ viết CRUD (Tạo, Đọc, Sửa, Xóa). Backend xịn là phải biết thiết kế hệ thống Caching (LRU/LFU), sử dụng Hàng đợi (Queue) để giảm tải, và am hiểu về Hashing, Heaps để đảm bảo CPU của máy chủ không bao giờ chạy tới 100% khi Traffic tăng đột biến.
