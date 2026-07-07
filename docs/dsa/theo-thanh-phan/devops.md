# DSA Trong DevOps & Infrastructure

> 💡 **Khái niệm**: DevOps (Hạ tầng, CI/CD, Mạng lưới) có vẻ như chỉ xoay quanh Docker, Kubernetes và các file Config (YAML). Nhưng đằng sau sự kỳ diệu của việc tự động hóa và điều phối hàng ngàn máy chủ, lại là những thuật toán và cấu trúc dữ liệu tinh vi nhất.

## 1. CI/CD & Quản Lý Phụ Thuộc (Dependency Management)

### Cây và Đồ thị (Directed Acyclic Graph - DAG)
- **Vấn đề:** Trong CI/CD pipeline (GitLab CI, GitHub Actions), bạn định nghĩa: "Để Deploy, phải Build xong. Để Build, phải Test xong. Test Frontend và Test Backend có thể chạy song song".
- **Giải pháp:** Hệ thống vẽ ra một Đồ thị có hướng (DAG). Sau đó dùng **Topological Sort** (Sắp xếp Topo) để quyết định thứ tự thực thi chính xác của các container. Nếu có vòng lặp (Circular Dependency), Topological Sort sẽ bắt lỗi ngay lập tức.
- **Terraform / Pulumi:** Công cụ quản lý hạ tầng (Infrastructure as Code). Nó phân tích code của bạn, dựng DAG để biết phải tạo AWS VPC trước, rồi mới tạo AWS EC2, rồi mới cắm EC2 vào VPC.

---

## 2. Mạng Lưới (Networking & Routing)

### Thuật toán Tìm đường (Dijkstra, Bellman-Ford)
- **BGP & OSPF:** Các giao thức định tuyến mạng Internet. Khi một gói tin đi từ Laptop của bạn tới máy chủ Facebook, nó phải băng qua hàng tá Router trung gian. Các Router này dùng thuật toán Dijkstra (OSPF) để tìm con đường cáp quang nào có độ trễ ngắn nhất (Shortest Path) để chuyển gói tin đi.
- **Trie (Prefix Tree):** Thuật toán *Longest Prefix Match*. Router IP tra cứu bảng định tuyến để xem IP `192.168.1.5` thuộc dải mạng nào. Nhờ dùng cấu trúc Trie, tốc độ định tuyến gói tin diễn ra ở mức phần cứng (O(1)).

---

## 3. Kubernetes & Điều Phối (Orchestration)

### Heaps / Priority Queue (Hàng Đợi Ưu Tiên)
- **Kube-Scheduler:** Trái tim của Kubernetes. Bạn đưa cho K8s 100 cái Container (Pods) và bạn có 5 cái Máy chủ (Nodes). Máy nào đang rảnh? Máy nào sắp hết RAM? 
- K8s dùng các thuật toán chấm điểm (Scoring) kết hợp Hàng đợi Ưu tiên (Priority Queue). Pod nào quan trọng (System Pods) sẽ được nhét vào đầu hàng đợi, và Node nào "trống trải" nhất sẽ được bốc ra từ Min Heap để nhét Pod vào.

### Hashing & Phân tán
- **Consistent Hashing:** Khi hệ thống có 10 server Memcached. DevOps dùng Consistent Hashing (Vòng tròn băm) để phân bổ đều tải. Khi 1 máy sập, dữ liệu tự động tràn qua máy bên cạnh một cách êm ái mà không làm vỡ kiến trúc.
- **Bloom Filter:** Proxy và Firewall dùng cấu trúc dữ liệu xác suất này. Nó có thể kiểm tra một IP có nằm trong Danh sách Đen (Blacklist 1 tỷ IP) hay không chỉ với vài Megabytes RAM. (Bù lại nó có tỷ lệ sai số nhỏ - False Positives).

---

## 4. Log Analysis & Tracing

### Thuật toán Tìm kiếm Chuỗi (Aho-Corasick, Rabin-Karp)
- **ELK Stack / Splunk:** DevOps phải giám sát hàng tỷ dòng Log mỗi ngày. Khi bạn gõ lệnh `grep "ERROR"` hoặc search trên Kibana, hệ thống áp dụng các thuật toán so khớp chuỗi tốc độ cao để moi ra dòng log bị lỗi giữa biển dữ liệu khổng lồ.
- **External Sort & MapReduce:** Khi file Log quá bự (Ví dụ 500GB), không thể load vào RAM. DevOps/Data Engineer phải viết script dùng External Merge Sort (Chia file lớn thành ngàn file nhỏ, sort rồi gộp lại) để xử lý.

## 5. Tóm tắt
Kỹ sư DevOps thực thụ (Platform Engineer) không phải là người học thuộc lòng cú pháp lệnh Docker. Đó là người hiểu hạ tầng phân tán hoạt động theo Thuật toán nào, để từ đó cấu hình, tinh chỉnh và xử lý sự cố (Troubleshoot) mạng lưới một cách có khoa học.
