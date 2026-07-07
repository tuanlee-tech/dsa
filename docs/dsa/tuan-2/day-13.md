# Day 13: Merge K Lists + News Feed

> 💡 **Pattern tuần này**: *"Scale không phải là chạy nhanh hơn — là chọn đúng cách tổ chức dữ liệu để không phải chạy lại từ đầu."*

## 🎬 Tình Huống ConnectMe

> *"User A theo dõi (Follow) 1000 người. Làm sao để trộn (Merge) bài viết mới nhất từ 1000 người này thành 1 Timeline liền mạch, sắp xếp theo thời gian thực mà không làm sập Database?"*

**Tuần này:** Scale | **Ngày:** 13/30 | **Độ khó:** Hard | **Thời gian:** 40 phút đọc + 50 phút thực hành

---

## 🧠 Phần 1: DSA — Merge K Sorted Lists

### 1.1. Khái niệm cốt lõi

Hãy tưởng tượng bạn có 1000 danh sách bài viết (mỗi danh sách của 1 user), và mỗi danh sách ĐÃ ĐƯỢC SẮP XẾP giảm dần theo thời gian.
Bài toán: Trộn 1000 danh sách đó thành 1 danh sách tổng, vẫn giữ nguyên thứ tự sắp xếp.

**Tại sao không gộp lại rồi Sort (`O(N log N)`)?**
Nếu tổng cộng có 1,000,000 bài viết, việc bỏ chung vào mảng rồi Sort rất chậm. Tận dụng việc *chúng đã được sort sẵn* sẽ nhanh hơn rất nhiều.

### 1.2. Giải pháp: Dùng Min Heap (Priority Queue)

1. Lấy bài viết đầu tiên (mới nhất) của 1000 users bỏ vào Heap. Heap sẽ giữ max 1000 phần tử.
2. Lấy (Extract Max) bài viết mới nhất từ Heap ra đưa vào Feed.
3. Bài viết vừa lấy ra thuộc về User X, ta lấy bài viết tiếp theo của User X bỏ vào Heap.
4. Lặp lại bước 2.

Độ phức tạp: **O(N log K)** với N là tổng số bài viết, K là số lượng danh sách (1000).

### 1.3. Code Implementation

::: code-group

```python [Python]
import heapq

# Giả sử chúng ta dùng mảng tuple (-timestamp, postId, listIndex, elementIndex)
# Dùng -timestamp để giả lập Max Heap bằng Min Heap của Python
def merge_k_feeds(feeds):
    min_heap = []
    result = []
    
    # Khởi tạo: Đưa bài viết mới nhất của MỖI user vào Heap
    for i in range(len(feeds)):
        if len(feeds[i]) > 0:
            # feed[i][0] là post mới nhất của list i
            heapq.heappush(min_heap, (-feeds[i][0]['time'], feeds[i][0]['id'], i, 0))
            
    # Xây dựng Feed tổng (Giả sử lấy 20 bài)
    while min_heap and len(result) < 20:
        neg_time, post_id, list_idx, elem_idx = heapq.heappop(min_heap)
        result.append(post_id)
        
        # Đưa bài tiếp theo của cùng user (list_idx) vào Heap
        if elem_idx + 1 < len(feeds[list_idx]):
            next_post = feeds[list_idx][elem_idx + 1]
            heapq.heappush(min_heap, (-next_post['time'], next_post['id'], list_idx, elem_idx + 1))
            
    return result

# 3 danh sách của 3 user (đã sort)
feeds = [
    [{"id": "A1", "time": 100}, {"id": "A2", "time": 80}],
    [{"id": "B1", "time": 90}, {"id": "B2", "time": 70}],
    [{"id": "C1", "time": 95}, {"id": "C2", "time": 85}],
]

print(merge_k_feeds(feeds))
# Output IDs: ['A1', 'C1', 'B1', 'C2', 'A2', 'B2']
```
:::

---

## 🏗️ Phần 2: System Design — News Feed Generation

Có 2 cách (Pattern) chính để sinh ra News Feed trong mạng xã hội:

### 2.1. Fan-out on Read (Pull Model)
Giống thuật toán `Merge K Lists` ở trên.
- Khi User mở app, hệ thống lấy list Following (1000 người).
- Query DB lấy bài viết mới nhất của 1000 người này.
- **Merge** chúng lại trên RAM (hoặc DB JOIN) và trả về.
- **Ưu:** Nhanh khi đăng bài (Viết 1 dòng vào DB).
- **Nhược:** RẤT CHẬM khi đọc Feed. (Thích hợp cho user bình thường ít follower).

### 2.2. Fan-out on Write (Push Model)
(Cách Twitter/X đang làm)
- User có 1 "Inbox" (Redis List) riêng biệt.
- Khi người bạn Follow đăng 1 bài (VD: Sơn Tùng M-TP đăng bài).
- Hệ thống đẩy (Push) bài viết đó vào "Inbox" của 10 triệu Followers NGAY LẬP TỨC bằng Message Queue.
- Khi bạn mở app, chỉ cần lấy từ "Inbox" của bạn ra. Không cần Merge gì cả!
- **Ưu:** Đọc Feed cực kỳ nhanh O(1).
- **Nhược:** Đăng bài cực chậm nếu có 10 triệu follower.

### 2.3. Giải pháp thực tế (Hybrid)
- **User bình thường:** Dùng Push Model.
- **KOL/Celeb (Hàng triệu follower):** Không Push. Dùng Pull Model. 
- Khi bạn load Feed, lấy Inbox của bạn + Merge trực tiếp với bài của Celeb mà bạn follow.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Merge k Sorted Lists (LeetCode #23 - Hard)
Bài toán kinh điển trên LeetCode. Trộn k danh sách liên kết (Linked Lists) đã sắp xếp. Sử dụng Min Heap!
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Cài đặt được thuật toán Merge K Lists bằng Heap
- [ ] So sánh được Fan-out on Read và Fan-out on Write
- [ ] Hiểu lý do tại sao các hệ thống lớn dùng Hybrid Model cho Feed

**Ngày tiếp theo:** [Day 14: Review + Build Chat + Recommendation →](/dsa/tuan-2/day-14)
