# Day 21: Review Tuần 3 + Build Component

> 💡 **Pattern tuần này**: *"Thông minh = DSA + Data. Không có thuật toán đúng, dữ liệu chỉ là rác."*

## 🎬 Tình Huống ConnectMe: Milestone 3

> *"ConnectMe giờ đã là một nền tảng thông minh. Nó tự động chặn tin nhắn lừa đảo (Spam Filter), tìm kiếm full-text cực mượt, gợi ý bài viết cá nhân hóa, và không bao giờ sập khi có đợt tấn công từ Bot (Rate Limiter). Hãy ghép mọi thứ lại thành một Intelligence Layer vững chắc."*

**Tuần này:** Intelligence | **Ngày:** 21/30 | **Độ khó:** Medium | **Thời gian:** 120 phút thực hành

---

## 🧠 Phần 1: Tổng Ôn DSA Tuần 3 (Intelligence)

Tự đánh giá xem bạn đã nắm vững chưa:

1. **KMP (String Matching):** Tìm kiếm chuỗi cực nhanh O(M+N) mà không lùi con trỏ (Backtracking). Ứng dụng: Lọc từ cấm.
2. **Inverted Index:** Đảo ngược tra cứu từ Document sang Keyword. Cốt lõi của Elasticsearch.
3. **PageRank & ML Pipeline:** Tính điểm uy tín của 1 Node trong đồ thị. Funnel của Recommendation Engine.
4. **LRU / LFU Cache:** Dọn dẹp RAM thông minh (O(1)). Dùng Linked List kết hợp Hash Map.
5. **Sliding Window:** Kỹ thuật chuyển bài toán từ O(N²) thành O(N). Thuật toán phía sau Rate Limiting.
6. **Consistent Hashing:** Chia tải dữ liệu trên vòng tròn. "Phép thuật" giúp Database Sharding không bị mất dữ liệu khi cắm thêm máy chủ.

---

## 🏗️ Phần 2: Mini Project — ConnectMe Intelligence API

Hãy code một service bằng Node/Python kết hợp các tính năng đã học.

### Starter Code (Incomplete)

::: code-group

```javascript [JavaScript]
class IntelligenceLayer {
  constructor() {
    // TODO Day 18: Khởi tạo LRU Cache (Capacity = 100)
    this.searchCache = new LRUCache(100);
    
    // TODO Day 16: Khởi tạo Search Engine
    this.invertedIndex = new InvertedIndex();
    
    // TODO Day 19: Rate Limiter Memory
    this.rateLimits = new Map(); // IP -> Array of timestamps
  }

  // 1. Rate Limiting Middleware (Day 19)
  checkRateLimit(ip) {
    const limit = 10; // 10 requests
    const windowMs = 60 * 1000; // 1 phút
    const now = Date.now();
    
    // TODO: Dùng Sliding Window Log để check xem IP có bị block không
    // Return true nếu cho phép, false nếu Block (429)
  }

  // 2. Chat Spam Filter (Day 15)
  processChatMessage(message) {
    const badWords = ["lừa đảo", "click link", "chuyển khoản"];
    // TODO: Dùng thuật toán KMP (hoặc indexOf optimization) để check
    // Nếu có bad word -> Trả về lỗi
  }

  // 3. Search API (Day 16 + Day 18)
  searchPosts(query) {
    // B1: Check Cache (LRU) - O(1)
    const cachedResult = this.searchCache.get(query);
    if (cachedResult !== -1) {
      console.log("Cache Hit!");
      return cachedResult;
    }

    // B2: Cache Miss -> Tìm trong Inverted Index - O(1) per word
    const results = this.invertedIndex.search(query, "AND");

    // B3: Lưu kết quả vào Cache
    this.searchCache.put(query, results);
    return results;
  }
}
```

:::

### Hướng Dẫn Giải Quyết (Common Pitfalls)

1. **Thứ tự thực thi (Pipeline):** Luôn phải đặt `Rate Limiter` làm lá chắn ngoài cùng. Không xử lý bất kỳ logic Spam Filter hay Search nào nếu user đang gửi quá nhanh.
2. **LRU Cache cho Search:** Search query có thể rất đa dạng (Long-tail query). Nếu để capacity quá lớn sẽ gây tốn RAM. Cần tuning capacity sao cho Hit Rate đạt khoảng 20-30% là đẹp. Đừng cố Cache những thứ user ít search.

---

## 🔗 Phần 3: Trắc nghiệm System Design (Mock Interview)

*Thử trả lời:*

**Q1:** Hệ thống Rate Limiter đang lưu trong RAM của Node.js (biến `this.rateLimits`). Nếu ConnectMe scale lên 10 servers Node.js, Rate Limiter còn hoạt động đúng không?
> *Gợi ý:* Không. User gọi Server 1 được 10 lần, rồi load balancer đẩy sang Server 2, user lại gọi được 10 lần nữa. Giải pháp: Phải chuyển Rate Limiter ra một hệ thống tập trung như Redis (dùng Lua Script).

**Q2:** Tại sao ElasticSearch / Full-text search engine thường ăn rất nhiều RAM?
> *Gợi ý:* Vì Inverted Index phải lưu mọi từ khóa có trong mọi bài viết. Từ khóa (Keys) phải nằm trên RAM thì mới search nhanh O(1) được. Do đó Elasticsearch cluster rất đắt tiền.

---

## 🎉 Chúc Mừng Bạn Đã Hoàn Thành Tuần 3!

Giờ đây ConnectMe không chỉ Scale được, mà còn rất Thông Minh. 
Tuy nhiên, "Server thông minh đến đâu mà cúp điện thì cũng sập". Tuần 4, chúng ta sẽ học về **RESILIENCE - Kiến trúc chịu lỗi**. Học cách làm hệ thống sống sót qua thảm họa!

**Ngày tiếp theo:** [Day 22: Load Balancing + Failover →](/dsa/tuan-4/day-22)
