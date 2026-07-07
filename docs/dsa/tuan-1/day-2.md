# Day 2: Array + Sorting + Feed Timeline

> 💡 **Pattern ngày hôm nay**: *"Mọi thứ đều bắt đầu từ cấu trúc dữ liệu đúng — chọn sai cấu trúc = chọn sai nền móng nhà."*

## 🎬 Tình Huống ConnectMe

> *"Feed phải hiển thị bài viết mới nhất lên đầu! Hiện tại đang dùng offset pagination SELECT * FROM posts LIMIT 20 OFFSET 10000 — chậm kinh khủng với 1M+ bài viết. Fix trước khi mất user!"*

**Tuần này:** Foundation | **Ngày:** 2/30 | **Độ khó:** Easy | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Array + Quick Sort

### 1.1. Khái niệm cốt lõi

**Array** là cấu trúc dữ liệu cơ bản nhất — dãy phần tử liên tiếp trong bộ nhớ, truy cập bằng index.

**Quick Sort Analogy:** Sắp xếp bài tarot — chọn 1 lá làm "pivot", chia thành 2 nhóm (nhỏ hơn pivot / lớn hơn pivot), rồi lặp lại cho từng nhóm.

```
[38, 27, 43, 3, 9, 82, 10]
         pivot = 43
    [27, 3, 9, 10, 38]  |  [82]
         pivot = 9
  [3]  |  [27, 10, 38]  |  [82]
         ...
Result: [3, 9, 10, 27, 38, 43, 82]
```

### 1.2. Big O Analysis

| Thuật toán | Best | Average | Worst | Space | Stable? |
|-----------|------|---------|-------|-------|---------|
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ |
| Tim Sort (JS/Python default) | O(n) | O(n log n) | O(n log n) | O(n) | ✅ |

**Khi nào dùng Quick Sort?**
- ✅ Sort in-place (ít memory)
- ✅ Average case nhanh nhất trong practice
- ✅ Cache-friendly (elements liên tiếp trong memory)

**Khi nào KHÔNG dùng?**
- ❌ Cần stable sort (giữ thứ tự phần tử bằng nhau) → Dùng Merge Sort
- ❌ Worst case O(n²) không chấp nhận được → Dùng Merge Sort
- ❌ Data gần sorted → Tim Sort (default trong JS/Python) tốt hơn

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
// Quick Sort cho ConnectMe Feed
// Average: O(n log n), Space: O(log n)

function quickSort(posts, compareFn) {
  if (posts.length <= 1) return posts;
  
  const pivot = posts[Math.floor(posts.length / 2)];
  const left = posts.filter(p => compareFn(p, pivot) < 0);
  const middle = posts.filter(p => compareFn(p, pivot) === 0);
  const right = posts.filter(p => compareFn(p, pivot) > 0);
  
  return [...quickSort(left, compareFn), ...middle, ...quickSort(right, compareFn)];
}

// Sort feed: mới nhất lên đầu
const feed = [
  { id: 1, content: "Hello!", createdAt: "2024-01-01T10:00:00Z" },
  { id: 2, content: "World!", createdAt: "2024-01-03T10:00:00Z" },
  { id: 3, content: "ConnectMe!", createdAt: "2024-01-02T10:00:00Z" },
];

const sortedFeed = quickSort(feed, (a, b) => {
  return new Date(b.createdAt) - new Date(a.createdAt); // Mới nhất trước
});

console.log(sortedFeed.map(p => p.content));
// ["World!", "ConnectMe!", "Hello!"]

// === Cursor-based Pagination ===
class FeedPaginator {
  constructor(posts) {
    this.posts = posts.sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  // O(log n) tìm vị trí cursor bằng Binary Search
  getPage(cursor = null, limit = 20) {
    let startIdx = 0;
    
    if (cursor) {
      // Binary search cho cursor position
      startIdx = this.findCursorIndex(cursor) + 1;
    }
    
    const items = this.posts.slice(startIdx, startIdx + limit);
    const nextCursor = items.length === limit 
      ? items[items.length - 1].id 
      : null;
    
    return { items, nextCursor, hasMore: nextCursor !== null };
  }

  findCursorIndex(cursorId) {
    return this.posts.findIndex(p => p.id === cursorId);
  }
}
```

```python [Python]
from datetime import datetime
from typing import List, Optional, Callable

def quick_sort(posts: list, key_fn: Callable) -> list:
    """Quick Sort — Average O(n log n)"""
    if len(posts) <= 1:
        return posts
    
    pivot = posts[len(posts) // 2]
    left = [p for p in posts if key_fn(p) < key_fn(pivot)]
    middle = [p for p in posts if key_fn(p) == key_fn(pivot)]
    right = [p for p in posts if key_fn(p) > key_fn(pivot)]
    
    return quick_sort(left, key_fn) + middle + quick_sort(right, key_fn)


# Sort feed: mới nhất lên đầu (dùng negative timestamp)
feed = [
    {"id": 1, "content": "Hello!", "created_at": "2024-01-01"},
    {"id": 2, "content": "World!", "created_at": "2024-01-03"},
    {"id": 3, "content": "ConnectMe!", "created_at": "2024-01-02"},
]

sorted_feed = quick_sort(feed, key_fn=lambda p: -datetime.fromisoformat(p["created_at"]).timestamp())
print([p["content"] for p in sorted_feed])
# ["World!", "ConnectMe!", "Hello!"]


class FeedPaginator:
    """Cursor-based Pagination — O(log n) seek"""
    
    def __init__(self, posts: list):
        self.posts = sorted(posts, key=lambda p: p["created_at"], reverse=True)
    
    def get_page(self, cursor: Optional[str] = None, limit: int = 20) -> dict:
        start_idx = 0
        
        if cursor:
            for i, p in enumerate(self.posts):
                if p["id"] == cursor:
                    start_idx = i + 1
                    break
        
        items = self.posts[start_idx:start_idx + limit]
        next_cursor = items[-1]["id"] if len(items) == limit else None
        
        return {"items": items, "next_cursor": next_cursor, "has_more": next_cursor is not None}
```

```typescript [TypeScript]
interface Post {
  id: number;
  content: string;
  createdAt: string;
}

interface PageResult {
  items: Post[];
  nextCursor: number | null;
  hasMore: boolean;
}

function quickSort<T>(arr: T[], compareFn: (a: T, b: T) => number): T[] {
  if (arr.length <= 1) return arr;
  
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => compareFn(x, pivot) < 0);
  const mid = arr.filter(x => compareFn(x, pivot) === 0);
  const right = arr.filter(x => compareFn(x, pivot) > 0);
  
  return [...quickSort(left, compareFn), ...mid, ...quickSort(right, compareFn)];
}

class FeedPaginator {
  private posts: Post[];

  constructor(posts: Post[]) {
    this.posts = quickSort(posts, (a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getPage(cursor: number | null = null, limit = 20): PageResult {
    let startIdx = cursor 
      ? this.posts.findIndex(p => p.id === cursor) + 1 
      : 0;
    
    const items = this.posts.slice(startIdx, startIdx + limit);
    const nextCursor = items.length === limit ? items[items.length - 1].id : null;
    
    return { items, nextCursor, hasMore: nextCursor !== null };
  }
}
```

:::

---

## 🏗️ Phần 2: System Design — Feed Timeline

### 2.1. Problem: Offset vs Cursor Pagination

```
❌ Offset Pagination (CHẬM):
SELECT * FROM posts ORDER BY created_at DESC LIMIT 20 OFFSET 100000;
→ DB phải đọc 100,020 rows rồi bỏ 100,000 → O(offset + limit)

✅ Cursor Pagination (NHANH):
SELECT * FROM posts 
WHERE created_at < '2024-01-15T10:00:00Z'  -- cursor
ORDER BY created_at DESC 
LIMIT 20;
→ DB nhảy thẳng đến cursor bằng B-Tree Index → O(limit)
```

### 2.2. High-Level Design

```mermaid
graph TD
    A[Client] -->|GET /api/feed?cursor=xxx| B[API Gateway]
    B --> C[Feed Service]
    C -->|1. Check cache| D[(Redis Cache)]
    D -->|Cache hit| C
    D -->|Cache miss| E[(PostgreSQL)]
    E -->|Cursor query| F[B-Tree Index on created_at]
    C -->|2. Cache result| D
    C -->|Response| A
```

### 2.3. Database Schema

```sql
CREATE TABLE posts (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT NOT NULL REFERENCES users(id),
    content     TEXT NOT NULL,
    created_at  TIMESTAMP DEFAULT NOW(),
    updated_at  TIMESTAMP DEFAULT NOW()
);

-- B-Tree Index cho cursor pagination (ORDER BY + WHERE)
CREATE INDEX idx_posts_created_at ON posts (created_at DESC);

-- Composite index cho user-specific feed
CREATE INDEX idx_posts_user_created ON posts (user_id, created_at DESC);
```

### 2.4. Trade-offs: Offset vs Cursor

| Aspect | Offset Pagination | Cursor Pagination |
|--------|------------------|-------------------|
| Performance | O(offset + limit) — chậm dần | O(limit) — luôn nhanh |
| Jump to page | ✅ Dễ dàng | ❌ Không thể |
| Real-time data | ❌ Bị lệch khi có data mới | ✅ Consistent |
| Implementation | ✅ Đơn giản | ⚠️ Phức tạp hơn |
| SEO | ✅ URL có page number | ❌ URL có cursor token |

---

## 🔗 Phần 3: Kết Nối DSA ↔ System Design

```
Array + Sort    ──► Feed Timeline ──► Posts sorted by created_at
Binary Search   ──► B-Tree Index  ──► O(log n) cursor seek
Cursor Pattern  ──► Pagination    ──► Infinite scroll in app
```

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Sort Feed by Engagement (Easy)
Sort bài viết theo `likes + comments * 2`. Bài nào engagement cao nhất lên đầu.
:::

::: warning 🎯 Bài tập 2: Merge Intervals — LeetCode #56 (Medium)
Cho danh sách khoảng thời gian user online `[[1,3],[2,6],[8,10],[15,18]]`. Merge các khoảng chồng nhau.

**Hint:** Sort theo start time, rồi merge khi overlap.
:::

::: danger 🎯 Bài tập 3: Design Feed cho 10M Users (Hard)
Feed của mỗi user khác nhau (theo follow list). Thiết kế: Fan-out on Write hay Fan-out on Read?
:::

---

## 📋 Checklist Tự Đánh Giá

- [ ] Tôi hiểu tại sao Quick Sort average O(n log n) nhưng worst O(n²)
- [ ] Tôi biết khi nào dùng Merge Sort thay Quick Sort
- [ ] Tôi có thể implement Cursor Pagination
- [ ] Tôi hiểu sự khác biệt Offset vs Cursor Pagination
- [ ] Tôi có thể giải thích tại sao B-Tree Index giúp cursor pagination nhanh

## 🔗 Tài Nguyên

| Nguồn | Link | Mô tả |
|-------|------|-------|
| LeetCode | [Merge Intervals](https://leetcode.com/problems/merge-intervals/) | Sort + merge |
| LeetCode | [Sort Colors](https://leetcode.com/problems/sort-colors/) | Dutch National Flag |
| Visualgo | [Sorting](https://visualgo.net/en/sorting) | Trực quan hóa sorting |

---

> 💬 *"Premature optimization is the root of all evil. But choosing the wrong pagination strategy from day 1? That's just laziness."*

**Ngày tiếp theo:** [Day 3: Tree + Comment Thread →](/dsa/tuan-1/day-3)
