# Day 14: Review Tuần 2 + Build Project

> 💡 **Pattern tuần này**: *"Scale không phải là chạy nhanh hơn — là chọn đúng cách tổ chức dữ liệu để không phải chạy lại từ đầu."*

## 🎬 Tình Huống ConnectMe: Milestone 2

> *"Hệ thống đã chịu được tải 1 triệu Users! Feed mượt mà với Cursor, Trending update realtime, gợi ý bạn bè chuẩn xác và hệ thống Chat không còn sập. Hãy tổng kết những gì đã học về Scale."*

**Tuần này:** Scale | **Ngày:** 14/30 | **Độ khó:** Medium | **Thời gian:** 120 phút thực hành

---

## 🧠 Phần 1: Tổng Ôn DSA Tuần 2 (Scale)

Hãy tự kiểm tra lại:

1. **Binary Search & B-Tree:** Chìa khóa để chuyển từ `OFFSET` chậm chạp sang `CURSOR` O(log N) cho Pagination.
2. **Heap (Priority Queue):** Lấy Top-K phần tử nhanh nhất O(log N) mà không cần Sort toàn bộ mảng. Dùng cho Trending, Leaderboard (Redis Sorted Set).
3. **Graph & BFS:** Duyệt đồ thị theo chiều rộng để tìm Bạn Chung (Mutual Friends) và Shortest Path.
4. **Graph & DFS:** Khám phá ngóc ngách, tìm các cụm liên kết (Connected Components) cho Recommendation Engine.
5. **Pub/Sub (Messaging):** Giải quyết bài toán Scale Real-time Chat qua nhiều Servers.
6. **Merge K Lists:** Thuật toán đứng sau Fan-out on Read để tổng hợp News Feed.

---

## 🏗️ Phần 2: Mini Project — ConnectMe Scale Architecture

Vẽ ra giấy hoặc dùng công cụ vẽ Diagram kiến trúc hiện tại của ConnectMe:

1. **API Gateway:** Nhận Request.
2. **Services:** Auth, Feed, Chat, Graph.
3. **Caching:** Redis cho Trending (Sorted Set) và Session.
4. **Pub/Sub:** Redis Pub/Sub hoặc Kafka để đồng bộ tin nhắn Chat giữa các Server.
5. **Database:** PostgreSQL (Có Index `created_at` cho Cursor) + Neo4j (cho quan hệ bạn bè).

### Trắc nghiệm System Design (Mock Interview)

*Hãy thử tự trả lời trước khi xem đáp án:*

**Q1:** Nếu Trending Hashtag dùng Redis Sorted Set, nhưng dung lượng Redis đầy thì làm sao?
> *Gợi ý:* Set TTL (Time To Live) cho keys. Trending thường chỉ quan tâm 24h qua. Chỉ giữ data 24h trong Redis, data cũ lưu về DB tĩnh.

**Q2:** Sơn Tùng M-TP đăng bài, ConnectMe sập. Tại sao?
> *Gợi ý:* Hiện tượng Thundering Herd. Nếu áp dụng Fan-out on Write đẩy vào Inbox của 10 triệu follower cùng 1 giây sẽ gây nghẽn Message Queue. Giải pháp là dùng Hybrid: Fan-out on Read riêng cho Celeb.

**Q3:** Chat Server bị restart, user mất tin nhắn đang gửi dở?
> *Gợi ý:* WebSockets là kết nối trạng thái (Stateful). Phải thiết kế client tự động reconnect, và fetch lại những tin bị miss (Message Sync bằng Last_Message_ID).

---

## 🎉 Chúc Mừng Bạn Đã Hoàn Thành Tuần 2!

Bạn đã nắm được các vũ khí cốt lõi để Scale một hệ thống Backend.
Tuần 3, chúng ta sẽ làm cho hệ thống này **THÔNG MINH HƠN (Intelligence)** với các thuật toán Tìm Kiếm Nâng Cao, Filter Spam, Caching chuyên sâu và Rate Limiting!

**Ngày tiếp theo:** [Day 15: KMP + Spam Filter →](/dsa/tuan-3/day-15)
