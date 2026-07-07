# Day 18: LRU / LFU Cache

> 💡 **Pattern tuần này**: *"Thông minh = DSA + Data. Không có thuật toán đúng, dữ liệu chỉ là rác."*

## 🎬 Tình Huống ConnectMe

> *"Database đang gánh 100k queries/giây cho những bài viết thịnh hành (Trending). Bạn quyết định đưa Redis vào làm Cache. Nhưng RAM Redis có hạn (VD: 10GB). Khi RAM đầy, phải xóa bớt dữ liệu cũ để lưu bài mới. Bạn sẽ chọn chiến lược (Eviction Policy) nào để xóa mà không làm giảm Hit Rate (Tỷ lệ trúng cache)?"*

**Tuần này:** Intelligence | **Ngày:** 18/30 | **Độ khó:** Medium | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — LRU & LFU Cache

### 1.1. Khái niệm cốt lõi

**Cache** giống như bàn làm việc của bạn. Nó nhỏ (RAM) nhưng lấy đồ rất nhanh. Tủ hồ sơ (Database) thì bự (Disk) nhưng lấy đồ rất chậm. Khi bàn làm việc đầy, bạn phải dọn bớt đồ.

Có 2 chiến lược dọn dẹp phổ biến nhất:
1. **LRU (Least Recently Used):** Dọn cái gì LÂU NHẤT KHÔNG ĐƯỢC ĐỤNG TỚI.
2. **LFU (Least Frequently Used):** Dọn cái gì ÍT ĐƯỢC XÀI NHẤT (dựa trên tần suất).

### 1.2. Phân tích cấu trúc LRU Cache (Cực kỳ quan trọng khi phỏng vấn)

Làm sao để thực hiện `get()` và `put()` trong **O(1)** time?
- Dùng **Hash Map** để `get()` trong O(1).
- Dùng **Doubly Linked List (Danh sách liên kết đôi)** để duy trì thứ tự thời gian, xóa/chèn O(1).

```text
Hash Map: key -> Node
Doubly Linked List: [Mới nhất] <-> [Giữa] <-> [Cũ nhất]

Khi có người get(Giữa):
1. Lấy Node từ Hash Map.
2. Bứt Node đó ra khỏi vị trí hiện tại trong Linked List. O(1)
3. Gắn Node đó lên đầu (Mới nhất). O(1)

Khi Cache đầy và cần put() mới:
1. Xóa Node ở đuôi (Cũ nhất) khỏi Linked List. O(1)
2. Xóa Key tương ứng trong Hash Map. O(1)
3. Chèn Node mới lên đầu.
```

### 1.3. Code Implementation (LRU Cache)

::: code-group

```javascript [JavaScript]
// Node của Doubly Linked List
class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map(); // key -> Node
    
    // Dummy head & tail để tránh check null lằng nhằng
    this.head = new Node(0, 0); 
    this.tail = new Node(0, 0);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  // Remove node khỏi Doubly Linked List
  _remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  // Chèn node ngay sau Head (Vị trí Mới nhất)
  _insertHead(node) {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next.prev = node;
    this.head.next = node;
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    
    const node = this.map.get(key);
    // Vừa được access -> Xóa vị trí cũ, đưa lên Head
    this._remove(node);
    this._insertHead(node);
    
    return node.value;
  }

  put(key, value) {
    if (this.map.has(key)) {
      this._remove(this.map.get(key));
    }
    
    const newNode = new Node(key, value);
    this.map.set(key, newNode);
    this._insertHead(newNode);
    
    if (this.map.size > this.capacity) {
      // Vượt capacity -> Xóa thằng ở Tail (Cũ nhất)
      const lruNode = this.tail.prev;
      this._remove(lruNode);
      this.map.delete(lruNode.key);
    }
  }
}

// Test
const cache = new LRUCache(2);
cache.put(1, "A"); // [1]
cache.put(2, "B"); // [2, 1]
cache.get(1);      // Trả về A, đổi thứ tự thành [1, 2]
cache.put(3, "C"); // Bị đuổi vì cũ nhất! [3, 1]
console.log(cache.get(2)); // -1 (Không tìm thấy)
```
:::

---

## 🏗️ Phần 2: System Design — Caching Strategy

Khi tích hợp Cache (Redis/Memcached) vào hệ thống thực tế, bạn không tự viết class LRU mà sẽ config Policy trong DB. Nhưng bạn cần biết cách ứng dụng Cache (Caching Pattern).

### 2.1. Cache Aside (Lazy Loading) - Phổ biến nhất
Hệ thống: Node.js (App) -> Redis (Cache) -> PostgreSQL (DB).

- 📖 **Đọc:** App tìm trong Cache. Có thì trả về (Hit). Không có (Miss) thì App gọi DB, lấy kết quả lưu vào Cache, rồi trả về.
- ✍️ **Ghi:** Ghi vào DB, sau đó XÓA (Invalidate) key trong Cache.
- *Lưu ý:* Luôn XÓA cache khi update DB, hiếm khi UPDATE trực tiếp cache để tránh race conditions.

### 2.2. LFU vs LRU trong thực tế
- **LRU** hoạt động tốt cho tin tức, MXH. Bài viết mới đăng sẽ hot, 2 ngày sau không ai quan tâm. (Recency matters).
- **LFU** hoạt động tốt cho tài nguyên tĩnh, danh mục tĩnh. (Ví dụ: Danh sách quốc gia, cấu hình website) vì nó được gọi rất nhiều lần bất kể thời gian.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: LRU Cache (LeetCode #146 - Medium)
Tự gõ lại toàn bộ LRU Cache mà không nhìn reference. Chú ý thao tác xử lý con trỏ (pointers) trong Doubly Linked List.
:::

::: warning 🎯 Bài tập 2: LFU Cache (LeetCode #460 - Hard)
Cài đặt LFU Cache. Khó hơn LRU rất nhiều. Cần 2 Hash Map và nhiều Doubly Linked List (Một list cho mỗi Frequency).
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Giải thích tại sao LRU Cache cần kết hợp cả Hash Map và Doubly Linked List
- [ ] Phân biệt LRU và LFU
- [ ] Hiểu Caching Pattern phổ biến nhất (Cache Aside) và nguyên tắc "Update DB -> Delete Cache"

**Ngày tiếp theo:** [Day 19: Sliding Window + Rate Limiter →](/dsa/tuan-3/day-19)
