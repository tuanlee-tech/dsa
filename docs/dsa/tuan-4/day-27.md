# Day 27: External Sort + MapReduce + Log Analysis

> 💡 **Pattern tuần này**: *"Production = khi mọi thứ có thể fail. Resilience là thiết kế cho failure, không phải chống failure."*

## 🎬 Tình Huống ConnectMe

> *"ConnectMe tạo ra 1 Terabyte (TB) file Logs mỗi ngày. CTO yêu cầu: 'Tìm và đếm xem User IP nào xuất hiện nhiều nhất trong 1 TB Logs này để block'. Rõ ràng bạn không thể load 1 TB vào mảng Array trong NodeJS vì RAM chỉ có 8GB. Chương trình sẽ văng lỗi `Out Of Memory (OOM)`. Làm sao xử lý dữ liệu lớn hơn RAM?"*

**Tuần này:** Resilience | **Ngày:** 27/30 | **Độ khó:** Hard | **Thời gian:** 40 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — External Sort (Sắp xếp ngoại)

### 1.1. Khái niệm cốt lõi

**Vấn đề:** Muốn đếm IP, thường ta sẽ Sort lại (để các IP giống nhau đứng cạnh nhau), rồi duyệt qua 1 lần. Nhưng QuickSort / MergeSort thông thường yêu cầu toàn bộ dữ liệu nằm trên RAM.

**Giải pháp: External Sort (Sắp xếp trên ổ cứng)**
Áp dụng tư duy **Divide and Conquer (Chia để trị)** kết hợp với thao tác Đọc/Ghi đĩa (Disk I/O).

### 1.2. Quy trình K-way Merge Sort

Ví dụ: File Log 100GB. RAM chỉ có 1GB.

**Bước 1: Split & Sort (Chia nhỏ và sắp xếp từng phần)**
1. Đọc 1GB logs từ file gốc vào RAM.
2. Dùng QuickSort để sắp xếp 1GB này ngay trên RAM.
3. Ghi 1GB đã sắp xếp xuống ổ cứng thành file tạm (ví dụ `chunk_1.txt`).
4. Lặp lại 100 lần. Ta có 100 files tạm, mỗi file 1GB đều đã được sắp xếp cục bộ.

**Bước 2: K-Way Merge (Trộn K danh sách)**
*(Gợi nhớ: Ở Day 13 bạn đã học Merge K Sorted Lists bằng Min Heap! Đây chính là lúc dùng nó)*
1. Mở (Open) cùng lúc 100 files `chunk_*.txt`.
2. Đọc dòng ĐẦU TIÊN (nhỏ nhất) của 100 files, đưa vào một Min Heap (Size 100).
3. Lấy phần tử nhỏ nhất từ Heap, ghi ra file `result.txt`.
4. Phần tử vừa lấy thuộc về file số `X`. Đọc tiếp 1 dòng từ file `X` đẩy vào Heap.
5. Cứ thế, file `result.txt` sẽ chứa 100GB dữ liệu đã sắp xếp hoàn hảo mà không bao giờ RAM bị lố 1GB!

---

## 🏗️ Phần 2: System Design — MapReduce (Hadoop / Spark)

External Sort giải quyết được bài toán 100GB trên 1 máy tính. Thế nếu là 1 PetaByte (1000 TB) Logs? Một máy tính copy cũng mất cả tuần. Chúng ta cần tính toán phân tán (Distributed Computing).

### 2.1. Tư duy MapReduce

Thay vì mang Dữ liệu (1PB) chạy tới Máy tính (Code), ta mang Máy tính (Code) chạy tới chỗ Dữ liệu.
Giả sử 1PB chia đều trên 1000 máy chủ (Mỗi máy giữ 1TB).

1. **Map (Ánh xạ):**
   - Đưa đoạn code nhỏ tới 1000 máy. Yêu cầu mỗi máy tự đếm Logs trên ổ cứng của nó.
   - Đầu ra của hàm Map: `(IP_A: 1), (IP_B: 1), (IP_A: 1)`.
2. **Shuffle (Trộn/Phân phát):**
   - Gom tất cả dữ liệu có CÙNG KEY về cùng một máy chủ (Dùng Hashing).
   - Máy X chuyên xử lý `IP_A`, máy Y chuyên xử lý `IP_B`.
3. **Reduce (Thu gọn):**
   - Máy X cộng dồn tất cả dữ liệu nó nhận được. `(IP_A, [1, 1, 1...])` -> `(IP_A: 50,000)`.

### 2.2. Big Data Tech Stack
- Trước đây: **Hadoop MapReduce** (Chạy trên ổ đĩa, chậm).
- Hiện nay: **Apache Spark** (Chạy trên RAM cluster cực lớn, nhanh gấp 100 lần Hadoop).
- Data Lake/Warehouse: **Snowflake, BigQuery, AWS Athena** (Viết SQL truy vấn thẳng vào hàng TB logs lưu trên S3).

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Câu hỏi Hệ Thống: Đọc file siêu lớn trong Node.js
Nếu không dùng Spark, bạn code Node.js để đọc file Log 50GB. Nếu dùng `fs.readFileSync('log.txt')`, server sẽ sập tức khắc. Hàm nào trong Node.js sinh ra để giải quyết việc này?
*(Hint: Node.js Streams - `fs.createReadStream()` - Nó đọc từng chunk vài KB vào RAM, xử lý xong đẩy đi luôn).*
:::

::: warning 🎯 Bài tập: Cấu trúc dữ liệu cho Heavy Hitters
Để đếm chính xác IP xuất hiện nhiều nhất trong luồng dữ liệu liên tục tốn rất nhiều RAM (nếu dùng Hash Map). Có một cấu trúc dữ liệu xác suất (Probabilistic Data Structure) có thể đếm gần chính xác tần suất với bộ nhớ siêu nhỏ tên là **Count-Min Sketch**. Hãy thử Google và tìm hiểu nguyên lý của nó!
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Hiểu lý do văng lỗi Out Of Memory khi load file lớn hơn dung lượng RAM
- [ ] Trình bày được ý tưởng Split & Merge bằng Min Heap của External Sort
- [ ] Hiểu cơ bản quy trình 3 bước Map - Shuffle - Reduce
- [ ] Biết khái niệm Streaming đọc file từng phần trong lập trình

**Ngày tiếp theo:** [Day 28: LCS + Diff Algorithm →](/dsa/tuan-4/day-28)
