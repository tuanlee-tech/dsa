# API Gateway & Load Balancer (Tầng Điều Phối)

> 💡 **Khái niệm**: Khi ứng dụng vượt mốc hàng triệu người dùng, bạn không thể phơi trần các Microservices ra ngoài Internet. Bạn cần một **"Người gác cổng"** (API Gateway) và **"Người chia bài"** (Load Balancer).

## 1. Load Balancer (Cân bằng tải)

ConnectMe có 100 máy chủ (Nodes) chạy cùng một mã nguồn Backend. Khi Request từ Client bay tới, Load Balancer (LB) đứng trước chặn lại và quyết định đẩy Request đó vào máy chủ nào.

### Các thuật toán chia tải (Load Balancing Algorithms):
1. **Round Robin (Xoay vòng):** Máy 1 -> Máy 2 -> Máy 3 -> Máy 1. (Dễ nhất, dùng Queue).
2. **Least Connections:** Đẩy vào máy chủ nào đang xử lý ÍT kết nối nhất hiện tại. (Dùng Min Heap).
3. **IP Hashing:** Dùng hàm băm `Hash(IP_Client) % Số_Máy_Chủ`. Đảm bảo một người dùng có IP cố định luôn luôn được đẩy vào cùng 1 máy chủ. (Quan trọng cho hệ thống Stateful).

**Lưu ý:** Load Balancer có thể là Phần cứng (F5) hoặc Phần mềm (Nginx, HAProxy, AWS ALB).

---

## 2. API Gateway (Người gác cổng)

API Gateway (Vd: Kong, AWS API Gateway, Nginx) xịn hơn Load Balancer. Nó có thể đọc và hiểu được nội dung bên trong Request (Layer 7 HTTP). Nhiệm vụ của nó là gom tất cả logic "Râu ria" (Cross-cutting concerns) vào một chỗ, để các Microservices bên trong chỉ tập trung code nghiệp vụ.

### Nhiệm vụ cốt lõi của API Gateway:

#### A. Authentication & Authorization (Xác thực)
Client gửi lên một chuỗi `JWT Token`. Thay vì để Service Auth, Service Feed, Service Chat phải tự viết code check Token. API Gateway sẽ đứng ra giải mã JWT (Hash Check), kiểm tra quyền (Role). Nếu hợp lệ, nó cho đi tiếp. Nếu sai, nó đá văng về lỗi 401 ngay lập tức.

#### B. Rate Limiting (Chống Spam / DDoS)
API Gateway dùng **Sliding Window Log** hoặc **Token Bucket** (sử dụng Redis) để đếm số lượng request.
- Nếu IP `1.1.1.1` gọi `/login` quá 5 lần/phút -> Khóa IP đó lại, trả về lỗi 429 Too Many Requests.
- Bảo vệ các Microservices mỏng manh bên trong khỏi việc sập nguồn do bot net tấn công.

#### C. Request Routing (Định tuyến)
API Gateway giữ một **Cây Tiền Tố (Trie/Radix Tree)** chứa các URL.
- Request `/api/v1/feed` -> Đẩy vào Feed Service.
- Request `/api/v1/chat` -> Đẩy vào Chat Service.

#### D. Aggregation (Gộp API - Tùy chọn)
Trong kiến trúc BFF (Backend For Frontend). Mobile App cần hiển thị Trang Cá Nhân (Cần 3 thông tin: Avatar, Danh sách bài viết, Số người theo dõi).
Thay vì Mobile App phải gọi 3 API riêng biệt. Nó chỉ gọi 1 API `/profile` lên API Gateway. Gateway sẽ tự động rẽ nhánh (Fork/Join) gọi xuống 3 Microservices, gộp 3 cục JSON lại thành 1 rồi trả về cho Mobile. (Tiết kiệm độ trễ mạng Internet chập chờn).

---

## 3. Kiến trúc Phân tán của Gateway

Nếu API Gateway là Cửa duy nhất, nhỡ Cửa sập thì sao (Single Point of Failure)?
- ConnectMe không chạy 1 API Gateway. Nó chạy **1 Cụm (Cluster)** API Gateway.
- Để đồng bộ dữ liệu (Ví dụ Token Bucket của Rate Limit) giữa các Gateway này, chúng sử dụng **Redis Cluster** làm bộ nhớ chung tốc độ cao.

## 4. Tóm tắt
Tầng Điều Phối là một lá chắn thép. Nó áp dụng các thuật toán Hashing, Queue, và Tree tốc độ cực cao (thường được viết bằng C/C++ hoặc Go) để lọc sạch các Request độc hại, trước khi phân phát khối lượng công việc khổng lồ cho các Microservices bên trong một cách mượt mà nhất.
