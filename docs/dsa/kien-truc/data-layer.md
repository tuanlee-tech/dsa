# Data Layer (Tầng Dữ Liệu)

> 💡 **Khái niệm**: Data Layer là "Kho bạc" của ConnectMe. Hệ thống có thể sập, Code có thể lỗi, nhưng Dữ Liệu thì tuyệt đối KHÔNG ĐƯỢC MẤT. Cấu trúc dữ liệu và giải thuật trong tầng này là nền tảng để lưu trữ hàng PetaBytes dữ liệu một cách an toàn và truy xuất cực nhanh.

*(Tầng này áp dụng các kiến thức [DSA Trong Database](/dsa/theo-thanh-phan/database) đã học).*

## 1. Hệ sinh thái Đa cơ sở dữ liệu (Polyglot Persistence)

Một hệ thống lớn không bao giờ chỉ dùng 1 loại Database (như MySQL). Mỗi nghiệp vụ có tính chất khác nhau, đòi hỏi Cấu trúc lưu trữ khác nhau. ConnectMe sử dụng:

### A. Relational Database (SQL - PostgreSQL/MySQL)
- **Lưu trữ:** Thông tin User, Giao dịch thanh toán (Billing).
- **Cấu trúc:** **B+Tree** (Indexing), Bảng có Schema chặt chẽ.
- **Tính chất:** ACID (Atomicity, Consistency, Isolation, Durability) - Đảm bảo dữ liệu không bao giờ bị sai sót (Ví dụ: Chuyển tiền).

### B. NoSQL - Document Store (MongoDB / DynamoDB)
- **Lưu trữ:** Nội dung Bài viết (Post), Cấu hình App.
- **Cấu trúc:** JSON, Hash Index.
- **Tính chất:** Linh hoạt, không cần Schema cứng. Nếu bài viết có thêm thuộc tính "Poll" (Bình chọn), không cần phải `ALTER TABLE`.

### C. NoSQL - Wide-Column Store (Cassandra)
- **Lưu trữ:** Lượt Like, Dữ liệu Logs, Thống kê. (Dữ liệu Insert cực kỳ nhiều, lên tới hàng triệu dòng/giây).
- **Cấu trúc:** **LSM-Tree** (Log-Structured Merge Tree).
- **Tính chất:** Khả năng Ghi (Write) đỉnh cao, mở rộng ngang (Sharding) dễ như ăn kẹo.

### D. In-Memory Cache (Redis)
- **Lưu trữ:** Cache Session, Leaderboard, OTP Code.
- **Cấu trúc:** **Hash Map, Skip List (Sorted Set), LRU/LFU Eviction**.
- **Tính chất:** Lưu trên RAM, tốc độ phản hồi < 1ms. Cứu tinh của Data Layer.

### E. Graph Database (Neo4j) - Đồ Thị
- **Lưu trữ:** Mối quan hệ Bạn Bè (Friendship), Gợi ý kết bạn.
- **Cấu trúc:** **Đồ thị (Graph - Nodes & Edges)**.
- **Tính chất:** Nếu dùng SQL để tìm "Bạn của Bạn của Bạn" phải dùng 3 vòng lệnh `JOIN` (Cực chậm O(N^3)). Graph Database dùng thuật toán BFS tìm mất vài mili-giây.

---

## 2. Bài toán Scale Data (Mở Rộng Dữ Liệu)

Khi Bảng `Posts` lên tới 10 Tỷ dòng, thao tác trên MySQL sẽ trở nên vô vọng dù có B+Tree Index. Cây quá to sẽ không nhét vừa RAM (Buffer Pool).

### Kỹ thuật Partitioning & Sharding (Phân mảnh)
Ta chặt cái bảng 10 Tỷ dòng ra thành 100 bảng nhỏ, lưu trên 100 con máy chủ Database khác nhau (Mỗi con 100 triệu dòng).

- **Sharding Key (Khóa phân mảnh):** Làm sao biết bài viết `Post_A` nằm ở máy nào?
- Thuật toán **Consistent Hashing (Vòng tròn băm)** được sử dụng. Băm `Hash(User_ID)` để xác định máy chủ lưu trữ. Nhờ vậy, mọi bài viết của User Tuan đều nằm chung 1 máy chủ, tăng tốc độ truy vấn.

---

## 3. Khả năng Chịu lỗi (High Availability) & Replication

Nếu cái ổ cứng của máy chủ MySQL bị cháy thì sao?

### Master-Slave Replication (Sao chép dữ liệu)
- **Kiến trúc:** 1 máy Master (Chỉ dùng để Ghi/Insert), 3 máy Slave (Chỉ dùng để Đọc/Select).
- Khi có dữ liệu mới ghi vào Master, Master sẽ dùng một Queue đẩy lệnh đó sang 3 máy Slave để tụi nó tự sao chép theo.
- Nhờ vậy, tốc độ Đọc được dàn trải (Scale Out) lên 3 máy.

### Thuật toán Đồng thuận (Consensus Algorithms)
- Nhỡ máy Master bị cháy thật thì sao?
- 3 máy Slave lập tức tổ chức "Bầu cử" để chọn ra Master mới. Thuật toán **Raft** hoặc **Paxos** (Dựa trên mô hình Đồ thị trạng thái và State Machine) được áp dụng để đảm bảo dù mạng có chập chờn, tụi nó vẫn bầu ra đúng 1 Master duy nhất, ngăn chặn tình trạng "Chia đôi não" (Split-Brain).

## 4. Tóm tắt Data Layer
Data Layer là nơi tập hợp những bộ não thiên tài nhất của Khoa học máy tính. Mọi cấu trúc từ Tree, Hash Map, Graph, Queue đến các thuật toán đồng thuận phức tạp đều được nhúng chặt vào lõi của các Database Engine để giữ cho ngọn hải đăng của Data luôn sáng ở các hệ thống toàn cầu.
