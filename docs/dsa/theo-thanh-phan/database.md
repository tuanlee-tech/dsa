# DSA Trong Database (Cơ Sở Dữ Liệu)

> 💡 **Khái niệm**: Database (CSDL) là một kiệt tác của ngành Khoa học Máy tính. Nó KHÔNG PHẢI là một cái kho nhét file lộn xộn. Nó là một cỗ máy tinh vi được xây dựng hoàn toàn dựa trên các cấu trúc dữ liệu khổng lồ nhằm tối ưu hóa việc lưu trữ trên ổ cứng (Disk) và truy xuất dữ liệu cực nhanh.

## 1. Cấu trúc dữ liệu TÌM KIẾM (Indexing)

Nếu một bảng có 1 tỷ dòng, việc quét tìm `WHERE id = 500` từ trên xuống dưới (Full Table Scan) sẽ tốn hàng phút. Database giải quyết bằng cách dùng **Index (Chỉ mục)**.

### B-Tree và B+Tree (MySQL, PostgreSQL)
- **Tại sao không dùng BST (Cây Nhị Phân)?** 
  BST chỉ có 2 nhánh. Với 1 tỷ dữ liệu, BST sẽ rất CAO. Mỗi lần đi xuống 1 tầng là 1 lần CPU phải chọc kim vào ổ cứng từ tính (Disk I/O) - thao tác này siêu chậm.
- **B-Tree (Balanced Tree):** B-Tree là cây Đa phân (N-ary). Một Nút (Block) có thể chứa tới hàng trăm con. Cây B-Tree rất LÙN (Thường chỉ cao 3-4 tầng). Nhờ vậy, tìm 1 tỷ dòng chỉ tốn đúng 3-4 lần đọc đĩa cứng! Tốc độ chớp mắt.
- **B+Tree:** Phiên bản nâng cấp. Chỉ các Nút Lá (Leaf) mới chứa Dữ liệu thật. Tất cả Nút Lá được kết nối với nhau bằng một **Doubly Linked List**. Nhờ đó, việc lấy dữ liệu theo khoảng `WHERE id BETWEEN 10 AND 100` chạy nhanh như chớp.

### Hash Index
- Không dùng Tree, dùng thẳng **Hash Map**.
- Tốc độ **O(1)**. Cực kỳ nhanh.
- Nhược điểm: Chỉ tìm được dấu bằng (`WHERE id = 5`). Không thể tìm lớn hơn/nhỏ hơn (`WHERE id > 5`).

### Inverted Index (ElasticSearch, MongoDB Text Index)
- Cấu trúc "Mục lục ngược". Thay vì lưu `Doc1: [Táo, Lê]`. Ta lưu `Táo: [Doc1, Doc2]`.
- Giúp tính năng Full-text Search (Tìm kiếm Google) tìm ra các bài viết chứa từ khóa `Táo` trong vòng vài mili-giây.

---

## 2. Cấu trúc dữ liệu LƯU TRỮ (Storage Engine)

### LSM-Tree (Log-Structured Merge Tree)
Dùng trong Cassandra, RocksDB, InfluxDB.
- **B-Tree có nhược điểm:** Nếu bạn INSERT dữ liệu liên tục 100,000 dòng/giây. B-Tree phải liên tục tách nhánh (Split), gây Random Write (Ghi ngẫu nhiên trên đĩa) cực kỳ chậm.
- **LSM-Tree:** Ghi thẳng mọi thứ vào một file Log tuần tự (Append-only) như viết nhật ký. Khi file đầy, nó gộp (Merge Sort) các file lại với nhau ở dưới nền. 
- => Giúp tốc độ GHI (Write) của Database tăng lên hàng ngàn lần. Cực kỳ thích hợp cho Dữ liệu chuỗi thời gian (IoT, Chart).

---

## 3. Các Thuật toán Xử Lý Câu Lệnh (Query Execution)

Khi bạn viết một câu lệnh `SELECT * FROM A JOIN B`. Database sẽ dùng thuật toán nào để nối 2 bảng lại với nhau?
1. **Nested Loop Join:** Dùng 2 vòng lặp `for` lồng nhau `O(N*M)`. Chậm nhất. Chỉ dùng khi 1 bảng cực nhỏ.
2. **Merge Join:** Nếu cả 2 bảng đã được Sắp xếp (Dựa vào Index). Database dùng thuật toán `Merge` (trong Merge Sort). Đi 2 con trỏ, tốc độ `O(N+M)`. Rất nhanh.
3. **Hash Join:** Database lấy Bảng nhỏ hơn, đập nó thành một cái Hash Map trên RAM. Sau đó quét Bảng lớn để tra vào Hash Map `O(N)`. Cực nhanh nhưng tốn RAM.

---

## 4. Tóm tắt
Hiểu về DSA trong Database là kỹ năng Tối thượng của Kỹ sư Backend (Senior). 
Khi bạn hiểu **B+Tree**, bạn sẽ biết tại sao KHÔNG NÊN đặt Index trên cột `Giới tính` (Vì nó chỉ có 2 giá trị Nam/Nữ, B-Tree sẽ bị vô dụng, Database quay về quét Full Scan).
Khi bạn hiểu **Linked List ở lá B+Tree**, bạn sẽ biết Cursor Pagination bằng `WHERE id > last_id` nhanh gấp vạn lần so với `OFFSET 100000 LIMIT 20`.
