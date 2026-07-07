# Day 29: System Design Tổng Hợp

> 💡 **Pattern tuần này**: *"Không có kiến trúc hoàn hảo, chỉ có kiến trúc phù hợp với Trade-offs (Sự đánh đổi)."*

## 🎬 Tình Huống ConnectMe: Bức Tranh Toàn Cảnh

> *"Ngày mai là Pitching kêu gọi Vốn vòng Series A. CEO yêu cầu bạn vẽ lên bảng trắng TOÀN BỘ kiến trúc của ConnectMe, từ lúc User mở App đến tầng Database sâu nhất. Bạn phải chứng minh hệ thống này có thể Scale lên 10 triệu User và chống chịu mọi thảm họa."*

**Tuần này:** Resilience | **Ngày:** 29/30 | **Độ khó:** Hard | **Thời gian:** 60 phút hệ thống hóa kiến thức

---

## 🧠 Phần 1: Các Mảnh Ghép DSA Xuyên Suốt MXH ConnectMe

Trong 4 tuần qua, bạn không học DSA để giải đố. Bạn đã dùng DSA để xây dựng ConnectMe:

| Tính Năng MXH | Cấu trúc dữ liệu / Thuật toán (DSA) | Tech Stack Ứng dụng |
|---------------|------------------------------------|---------------------|
| Authentication & Session | **Hash Map** O(1) tra cứu | Redis |
| Render Timeline feed | **Array + Quick Sort** O(n log n) | Postgres / V8 Engine |
| Phân trang Feed (Pagination) | **Binary Search Tree** O(log n) | Postgres B-Tree Index |
| User Autocomplete (@mention)| **Trie (Prefix Tree)** O(m) | Node.js Memory / Redis |
| Hoàn tác hành động (Undo) | **Stack** (LIFO) | Local State / Command Pattern |
| Hệ thống thông báo (Notification)| **Queue** (FIFO) | RabbitMQ / Kafka |
| Mutual Friends (Bạn chung) | **Graph + BFS** (Chiều rộng) | Neo4j Graph DB |
| Gợi ý kết bạn (Recommendation)| **Graph + DFS** (Cụm liên kết) | Spark Batch Processing |
| Trending Hashtags (Top K) | **Min Heap** O(log n) | Redis Sorted Set (ZSET) |
| Lọc Spam & Chat filter | **KMP / Aho-Corasick** (String) | Content Moderation Service |
| Tối ưu RAM cho Trending | **LRU / LFU Cache** (DLL + Hash) | Memcached / Redis Config |
| Chặn Bot DDoS / Rate Limit | **Sliding Window** O(n) | Token Bucket via Redis Lua |
| Tìm quán Cafe gần nhất | **Geohash + Dijkstra/A*** | PostGIS / Spatial Index |
| Tổng hợp Feed nhiều user | **Merge K Sorted Lists** | Fan-out on Read Service |
| Phân phối Database Shards | **Consistent Hashing** | Cassandra / DynamoDB |
| Resumable Video Upload | **Sliding Window Protocol** | AWS S3 Multipart Upload |

---

## 🏗️ Phần 2: Kiến trúc Hệ thống Tổng thể (High-Level Architecture)

Đây là bức tranh vẽ tay (Whiteboard) bạn sẽ vẽ cho Nhà đầu tư / Người phỏng vấn:

```mermaid
graph TD
    User((User Devices)) -->|HTTPS / WSS| CDN[Cloudflare CDN + WAF]
    CDN --> LB[Load Balancer - NGINX]
    
    %% API Gateway Layer
    LB --> API_GW[API Gateway / Rate Limiter]
    
    %% Services Layer
    API_GW --> Auth[Auth Service]
    API_GW --> Feed[Feed Service]
    API_GW --> Chat[Chat Service - WebSockets]
    API_GW --> Search[Search Service]
    
    %% Caching Layer
    Feed -.->|Check| Cache[(Redis Cache Cluster)]
    Chat -.->|Pub/Sub| Cache
    
    %% Database Layer
    Auth --> DB_Master[(PostgreSQL Master)]
    Feed --> DB_Master
    DB_Master ==Replication==> DB_Slave[(Postgres Slaves)]
    
    %% Async Processing
    Feed -->|Post Event| Kafka[Apache Kafka Queue]
    Kafka --> NotifWorker[Notification Worker]
    Kafka --> MLWorker[ML Pipeline - PageRank]
    
    %% Specialized DBs
    Search --> ES[(Elasticsearch)]
    Chat --> Cassandra[(Cassandra - NoSQL)]
```

### Cách trình bày (Thuyết trình Architecture):

1. **Client Edge:** Request đi qua CDN (Cloudflare) để lấy ảnh/video nhanh (LFU Cache). WAF chặn DDOS.
2. **Gateway:** API Gateway check Rate Limit bằng *Sliding Window* / *Token Bucket*. Nếu OK, điều hướng vào Service.
3. **Stateless Services:** Các microservices chạy trên Node.js/Go. Tự động Auto-scale ngang, dùng *Round Robin* Load Balancer.
4. **Caching:** Giảm tải 80% cho DB. Dùng *LRU Cache policy* để giải phóng RAM. Dùng *Consistent Hashing* nếu cụm Redis lớn.
5. **Database:** Postgres cho Transaction. Cassandra cho High-write (Chat). Elasticsearch cho Full-text search (*Inverted Index*).
6. **Asynchronous (Background Jobs):** Khi post bài, Feed Service quăng event vào Kafka. Worker tự động chạy ngầm gửi Notif (*Queue*) và update điểm số ML (*PageRank*). Hệ thống không bao giờ bắt user chờ đợi.

---

## 🧪 Phần 3: 5 Câu Hỏi "Sát Thủ" Phỏng Vấn System Design

Nếu bạn design như trên, người phỏng vấn sẽ vặn vẹo. Hãy chuẩn bị:

1. **"Nếu Event push từ Feed Service vào Kafka bị thất lạc (Network failure), Notification Worker không nhận được, User không có thông báo. Bạn xử lý sao?"**
   > *Đáp:* Cấu hình Kafka `acks=all` để đảm bảo lưu an toàn. Dùng Outbox Pattern ở tầng DB. 
2. **"Nếu người nổi tiếng (Sơn Tùng MTP) đăng bài, kiến trúc Fan-out on Write đẩy vào Kafka 10 triệu message gây nghẽn. Giải quyết thế nào?"**
   > *Đáp:* Dùng Hybrid Model (Day 13). Push cho user thường, Pull cho Celeb.
3. **"Làm sao đảm bảo tính Unique (Độc nhất) của ID bài viết khi sinh ra từ nhiều máy chủ khác nhau?"**
   > *Đáp:* Dùng thuật toán Twitter Snowflake (Bao gồm Timestamp + Machine ID + Sequence).
4. **"Cache Stampede: Nếu bài viết cực Hot bị Expire khỏi Redis, hàng ngàn request cùng lúc lao vào chọc thủng PostgreSQL. Chặn thế nào?"**
   > *Đáp:* Dùng Mutex Lock. Chỉ cho phép 1 request duy nhất vào DB query, các request khác chờ. Hoặc dùng Probabilistic Early Expiration.
5. **"Server của bạn triển khai ở Mỹ và VN. Làm sao đồng bộ Master Database giữa 2 lục địa?"**
   > *Đáp:* Rất khó để đồng bộ 2 chiều (Multi-master). Giải pháp phổ biến: Master ở Mỹ, Read Replica ở VN. Hoặc chuyển sang dùng NewSQL (CockroachDB / Spanner) hỗ trợ phân tán địa lý tự động.

---
## 🎉 Chuẩn Bị Tốt Nghiệp!
Bạn đã nắm trong tay một Hệ Thống Vận Hành (Working System) thực sự. 
Ngày mai, Ngày 30: Chúng ta sẽ điền Form tốt nghiệp, Review lại lộ trình và tìm bến đỗ tiếp theo!

**Ngày tiếp theo:** [Day 30: Final Project - Tốt Nghiệp! →](/dsa/tuan-4/day-30)
