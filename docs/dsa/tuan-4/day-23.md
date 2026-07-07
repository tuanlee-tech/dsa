# Day 23: Leader Election + Replication

> 💡 **Pattern tuần này**: *"Production = khi mọi thứ có thể fail. Resilience là thiết kế cho failure, không phải chống failure."*

## 🎬 Tình Huống ConnectMe

> *"Bạn vừa thiết lập 3 Database PostgreSQL (1 Master để Ghi, 2 Slave để Đọc). Cân bằng tải phân phối rất mượt. Đột nhiên, ổ cứng của máy Master bốc cháy. Hệ thống không thể GHI thêm bài viết mới nào (Downtime). Ai sẽ là người lên thay máy Master? Làm sao 2 máy Slave tự động bầu ra 1 Master mới (Leader Election) mà không bị tranh giành?"*

**Tuần này:** Resilience | **Ngày:** 23/30 | **Độ khó:** Hard | **Thời gian:** 40 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: Kiến thức cốt lõi — Consensus Algorithms (Thuật toán Đồng thuận)

### 1.1. Vấn đề "Split-Brain" (Não chẻ)
Nếu DB Master chết, Slave A tự phong làm Master. Slave B không biết, cũng tự phong làm Master. Client 1 ghi dữ liệu vào A, Client 2 ghi vào B. Hệ thống bị phân mảnh, dữ liệu lệch hoàn toàn. Gọi là **Split-Brain**.

Để giải quyết, các Nodes phải "bầu cử" (Vote). Theo luật đa số (Quorum): Phải có > 50% số Nodes đồng ý thì mới được lên làm Master.

### 1.2. Thuật toán Raft (Rất phổ biến trong Redis, etcd, Kafka)
1. Mọi máy khởi đầu là **Follower**. Có một bộ đếm ngược ngẫu nhiên (VD: 150ms - 300ms).
2. Ai đếm ngược xong trước, tự ứng cử làm **Candidate**. Gửi tin nhắn xin Vote cho các máy khác.
3. Các máy khác đồng ý Vote. Nếu Candidate nhận đủ quá nửa số Vote, nó trở thành **Leader (Master)**.
4. Leader liên tục gửi "Heartbeat" (Nhịp tim) cho Followers để khẳng định "Tao vẫn sống".
5. Nếu Follower không nhận được Heartbeat (Master chết), bộ đếm ngược kích hoạt lại -> Bầu cử mới bắt đầu.

*(Phần này không có code implementation cụ thể vì thuật toán Đồng thuận rất phức tạp, thuộc mảng Distributed Systems. Mục tiêu là hiểu khái niệm).*

---

## 🏗️ Phần 2: System Design — Database Replication & CAP Theorem

### 2.1. Replication (Nhân bản dữ liệu)
Là quá trình copy data từ Master sang Slave. Có 2 dạng:
- **Synchronous (Đồng bộ):** User tạo bài. Master lưu xong, BẮT BUỘC đợi 2 Slaves lưu xong mới báo Thành công (200 OK) cho User. Chậm, nhưng an toàn tuyệt đối.
- **Asynchronous (Bất đồng bộ):** Master lưu xong báo Thành công ngay. Sau đó đẩy data cho Slaves dưới nền. Nhanh, nhưng nếu Master chết giữa chừng, data chưa qua Slave sẽ bị mất. (Phổ biến nhất).

### 2.2. Định lý CAP (CAP Theorem)
Định lý số 1 của Kỹ sư Backend phân tán:
- **C (Consistency):** Tính nhất quán (Mọi node luôn đọc được data mới nhất).
- **A (Availability):** Tính sẵn sàng (Mọi request không lỗi luôn nhận được response).
- **P (Partition Tolerance):** Khả năng chịu chia cắt mạng (Đứt cáp giữa 2 server).

**Quy tắc:** Trong 1 hệ thống phân tán, Mạng luôn có thể bị đứt (P là bắt buộc phải có). Bạn chỉ được chọn **C hoặc A**.

- **CP (Ưu tiên Consistency):** MongoDB, etcd. Nếu mất mạng, hệ thống thà TỪ CHỐI request (giảm A) chứ nhất quyết không trả về dữ liệu cũ.
- **AP (Ưu tiên Availability):** DynamoDB, Cassandra. Nếu mất mạng, hệ thống vẫn cứ trả về dữ liệu (có thể là đồ cũ, mốc meo). Chấp nhận hi sinh C. Mạng xã hội như ConnectMe thường chọn AP (Không sao nếu bạn thấy số Like bị trễ 2 giây).

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Câu hỏi Thiết Kế: Cấu hình bao nhiêu máy Slave?
Để áp dụng luật Quorum (> 50% số vote), số lượng Server Database (Master + Slave) nên là số CHẴN hay LẺ?
*(Hint: 3 máy vs 4 máy. Nếu đứt mạng làm đôi, 4 máy tách thành 2 và 2, có ai đạt >50% vote không?)*
:::

::: warning 🎯 Câu hỏi Interview: Eventual Consistency
Nếu hệ thống ConnectMe chọn mô hình AP (Asynchronous Replication). C sẽ không đảm bảo 100%. Trạng thái này gọi là "Eventual Consistency" (Nhất quán cuối cùng). 
Hãy cho một ví dụ User Experience (UX) bị lỗi nhẹ do Eventual Consistency trong Facebook.
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Hiểu tại sao cần Leader Election khi dùng kiến trúc Master-Slave
- [ ] Giải thích được nguyên nhân gây ra Split-Brain và vai trò của luật Đa số (Quorum)
- [ ] Nắm vững 3 chữ C-A-P và tại sao không bao giờ đạt được cả 3 cùng lúc
- [ ] So sánh Đồng bộ và Bất đồng bộ trong Replication

**Ngày tiếp theo:** [Day 24: Sliding Window Protocol + Resumable Upload →](/dsa/tuan-4/day-24)
