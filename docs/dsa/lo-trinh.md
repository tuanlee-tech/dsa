# 🎬 KỊCH BẢN XUYÊN SUỐT: "ConnectMe Startup"

**Bối cảnh:** Bạn là CTO của startup **"ConnectMe"** — một nền tảng mạng xã hội mới. Mỗi ngày, team của bạn gặp một vấn đề thực tế và phải áp dụng DSA + System Design để giải quyết. Không lý thuyết khô khan — chỉ có **problems → solutions → implementation**.

---

### 📋 Checklist Mỗi Ngày

```
□ Đọc kịch bản (5 phút)
□ Học DSA pattern (30 phút)
□ Implement thuật toán (45 phút)
□ Thiết kế system component (30 phút)
□ Code mini project kết hợp cả hai (60 phút)
□ Review + Ghi chú "Khi nào dùng" (15 phút)
```

---

### 🏗️ TUẦN 1: FOUNDATION — "Ngày Đầu Tiên Của Startup"

**💡 Pattern Tuần 1:** *"Mọi thứ đều bắt đầu từ cấu trúc dữ liệu đúng — chọn sai cấu trúc = chọn sai nền móng nhà."*

| Ngày | Tình huống (Kịch bản) | DSA cần học | System Design | Ứng dụng ngay |
|------|----------------------|-------------|---------------|---------------|
| **Day 1** | CEO yêu cầu: "Làm trang đăng ký đơn giản, nhưng phải check email trùng lặp nhanh!" | **Hash Map / Set** — O(1) lookup | Database indexing (Hash Index) | User registration, duplicate detection |
| **Day 2** | "Feed phải hiển thị bài viết theo thứ tự thời gian, mới nhất lên đầu!" | **Array + Sorting (Quick Sort)** | Database pagination, cursor-based | News feed, timeline |
| **Day 3** | "User bắt đầu comment, nhưng phải hiển thị theo thread (trả lời lồng nhau)!" | **Tree (N-ary Tree)** | Nested set model, adjacency list | Comment thread, reply system |
| **Day 4** | "Có 1M users rồi! Search user phải nhanh, gõ 2 chữ là ra tên!" | **Trie (Prefix Tree)** | Search index, autocomplete API | @mentions, search suggestions |
| **Day 5** | "User muốn undo lại bài viết vừa xóa!" | **Stack (LIFO)** | Soft delete, audit log | Undo/Redo, history |
| **Day 6** | "Notification phải đến đúng thứ tự, không được lộn xộn!" | **Queue (FIFO)** | Message queue (RabbitMQ/SQS) | Notification system, task queue |
| **Day 7** | **Review Tuần 1** | Build mini project: User system + Feed + Comments | | |

---

### 🚀 TUẦN 2: SCALE — "1 Triệu Users Và Những Vấn Đề"

**💡 Pattern Tuần 2:** *"Scale không phải là chạy nhanh hơn — là chọn đúng cách tổ chức dữ liệu để không phải chạy lại từ đầu."*

| Ngày | Tình huống | DSA cần học | System Design | Ứng dụng ngay |
|------|-----------|-------------|---------------|---------------|
| **Day 8** | "Feed chậm quá! Mỗi lần load phải query 1M bài viết!" | **Binary Search** + **Two Pointers** | Database sharding, read replicas | Pagination optimization, cursor pagination |
| **Day 9** | "Trending topics! Cần biết hashtag nào hot nhất 24h qua!" | **Heap (Priority Queue)** + **Counting** | Redis Sorted Set, time-window aggregation | Trending, top-K, leaderboard |
| **Day 10** | "User A follow User B, B follow C — tìm chung bạn bè!" | **Graph + BFS** | Social graph database (Neo4j) | Friend suggestions, mutual friends |
| **Day 11** | "Gợi ý kết bạn: 'Bạn có thể quen những người này'" | **Graph + DFS** + **Connected Components** | Graph traversal, recommendation engine | Friend recommendation, network analysis |
| **Day 12** | "Tin nhắn phải real-time, không được delay!" | **Queue + Pub/Sub** | WebSocket, message broker (Kafka) | Chat system, live notifications |
| **Day 13** | "Mỗi user có 1000+ bạn, feed phải merge tất cả!" | **Merge K Sorted Lists** + **Heap** | Fan-out on write vs read | News feed generation, aggregation |
| **Day 14** | **Review Tuần 2** | Build: Real-time chat + Friend recommendation | | |

---

### 🧠 TUẦN 3: INTELLIGENCE — "Platform Thông Minh"

**💡 Pattern Tuần 3:** *"Thông minh = DSA + Data. Không có thuật toán đúng, dữ liệu chỉ là rác."*

| Ngày | Tình huống | DSA cần học | System Design | Ứng dụng ngay |
|------|-----------|-------------|---------------|---------------|
| **Day 15** | "Spam filter! Phát hiện comment spam nhanh!" | **String Matching (KMP/Rabin-Karp)** | Content moderation pipeline | Spam detection, keyword filter |
| **Day 16** | "Search 'photos of my friends in Paris' — phải hiểu ngữ nghĩa!" | **Inverted Index** + **TF-IDF** | Elasticsearch, full-text search | Search engine, content discovery |
| **Day 17** | "News feed cá nhân hóa — mỗi user thấy feed khác nhau!" | **Weighted Graph** + **PageRank** | Recommendation algorithm, ML pipeline | Personalized feed, content ranking |
| **Day 18** | "Cache lại feed của user hot, đỡ query database!" | **LRU Cache** + **LFU Cache** | CDN, Redis, browser cache | Feed caching, API response cache |
| **Day 19** | "Rate limit: Mỗi IP chỉ được 100 requests/phút!" | **Sliding Window** + **Token Bucket** | API Gateway, rate limiter | DDoS protection, fair usage |
| **Day 20** | "Consistent hashing: Thêm server mới không mất data!" | **Consistent Hashing** | Distributed cache, database sharding | Horizontal scaling, load balancing |
| **Day 21** | **Review Tuần 3** | Build: Personalized feed + Search + Rate limiter | | |

---

### 🛡️ TUẦN 4: RESILIENCE — "Khi Mọi Thứ Dở Chứng"

**💡 Pattern Tuần 4:** *"Production = khi mọi thứ có thể fail. Resilience là thiết kế cho failure, không phải chống failure."*

| Ngày | Tình huống | DSA cần học | System Design | Ứng dụng ngay |
|------|-----------|-------------|---------------|---------------|
| **Day 22** | "Server A chết, traffic phải chuyển sang B ngay!" | **Load Balancing Algorithms** (Round Robin, Least Connections) | Health check, failover, active-passive | High availability, zero downtime |
| **Day 23** | "Database master chết, slave phải lên thay!" | **Leader Election** (Raft/Paxos consensus) | Database replication, CAP theorem | Disaster recovery, data consistency |
| **Day 24** | "Upload ảnh 10MB, nhưng connection yếu, hay bị fail giữa chừng!" | **Sliding Window Protocol** | Chunked upload, resumable upload | File upload, video streaming |
| **Day 25** | "Tìm đường đi ngắn nhất từ user A đến B trong mạng lưới!" | **Dijkstra** + **A\*** | Routing algorithm, map service | Shortest path, network routing |
| **Day 26** | "Cron job chạy mỗi đêm: Tính toán báo cáo, nhưng phải đúng thứ tự task!" | **Topological Sort** | Job scheduler, DAG workflow | CI/CD pipeline, ETL pipeline |
| **Day 27** | "Phân tích log: Tìm pattern lỗi trong 1 tỷ dòng log!" | **External Sort** + **MapReduce** | Log aggregation, big data processing | Log analysis, data pipeline |
| **Day 28** | "Tìm xem 2 version code khác nhau chỗ nào!" | **LCS (Longest Common Subsequence)** | Diff algorithm, version control | Git diff, document comparison |
| **Day 29** | **System Design Tổng Hợp** | Thiết kế toàn bộ ConnectMe architecture | Microservices, event-driven, CQRS | Full system design |
| **Day 30** | **Final Project** | Build + Deploy ConnectMe với tất cả features | | |

---

## 🏗️ PHẦN 5: KIẾN TRÚC TỔNG HỢP CONNECTME (Day 30)

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                         │
│  React/Vue App  ←→  Mobile App  ←→  Third-party API         │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                      API GATEWAY                            │
│  Rate Limiter (Sliding Window)  +  Load Balancer            │
│  Auth (JWT + Session Hash Map)                              │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                   MICROSERVICES LAYER                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │  User    │  │   Feed   │  │   Chat   │  │  Search  │     │
│  │ Service  │  │ Service  │  │ Service  │  │ Service  │     │
│  │(Hash Map)│  │(Priority │  │(Queue +  │  │(Trie +   │     │
│  │          │  │  Queue)  │  │WebSocket)│  │Inverted  │     │
│  │          │  │          │  │          │  │  Index)  │     │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘     │
│  ┌──────────┐  ┌──────────┐  ┌─────────────┐                │
│  │  Graph   │  │  Media   │  │ Notification│                │
│  │ Service  │  │ Service  │  │  Service    │                │
│  │(BFS/DFS) │  │(Chunked  │  │(Pub/Sub +   │                │
│  │          │  │ Upload)  │  │  Queue)     │                │
│  └──────────┘  └──────────┘  └─────────────┘                │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    DATA LAYER                               │
│  ┌──────────┐  ┌──────────┐  ┌─────────────┐  ┌────────────┐│
│  │PostgreSQL│  │  Redis   │  │Elasticsearch│  │  Kafka     ││
│  │(Primary) │  │(Cache +  │  │(Search +    │  │(Message    ││
│  │          │  │Session)  │  │ Analytics)  │  │ Queue)     ││
│  └──────────┘  └──────────┘  └─────────────┘  └────────────┘│
│  ┌──────────┐  ┌────────────┐                               │
│  │  Neo4j   │  │    S3      │                               │
│  │(Social   │  │(Media      │                               │
│  │  Graph)  │  │ Storage)   │                               │
│  └──────────┘  └────────────┘                               │
└─────────────────────────────────────────────────────────────┘
```
