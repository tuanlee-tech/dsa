# 📚 GIÁO TRÌNH: DSA + SYSTEM DESIGN TỪ ZERO

## 🎯 Mục Tiêu Khóa Học

Sau 30 ngày, bạn sẽ:
- ✅ **Phân tích** bất kỳ bài toán web app nào và chọn đúng DSA
- ✅ **Thiết kế** system architecture từ zero đến scale
- ✅ **Implement** các thành phần core: feed, chat, search, cache, rate limiter
- ✅ **Debug** performance issues bằng Big O analysis
- ✅ **Trả lời** system design interview với confidence



## 📦 PHẦN 1: CẤU TRÚC DỮ LIỆU (Data Structures)

### 1.1. Cơ Bản (Bắt buộc)

| Cấu Trúc | Mô tả | Ứng dụng trong Web |
|----------|-------|-------------------|
| **Array / List** | Danh sách tuần tự | Hiển thị danh sách sản phẩm, comments, posts |
| **Hash Map / Object / Dictionary** | Key-value pairs | Cache dữ liệu, đếm frequency, session storage |
| **Set** | Tập hợp không trùng lặp | Loại bỏ duplicate tags, check quyền user |
| **Stack** | LIFO (Last In First Out) | Undo/Redo, browser history, bracket matching |
| **Queue** | FIFO (First In First Out) | Task queue, message queue, request handling |
| **Linked List** | Danh sách liên kết | Implement LRU Cache, playlist, undo chains |

### 1.2. Nâng Cao (Quan trọng)

| Cấu Trúc | Mô tả | Ứng dụng trong Web |
|----------|-------|-------------------|
| **Tree** | Cây phân cấp | DOM manipulation, folder structure, org chart |
| **Binary Search Tree (BST)** | Cây tìm kiếm nhị phân | Indexing, auto-complete, sorted data |
| **Heap / Priority Queue** | Hàng đợi ưu tiên | Job scheduling, load balancing, top-K results |
| **Trie (Prefix Tree)** | Cây tiền tố | Auto-complete, search suggestions, spell check |
| **Graph** | Đồ thị | Social network (friends/connections), routing, recommendation engine |
| **Disjoint Set (Union-Find)** | Tập hợp rời nhau | Grouping users, connected components |

### 1.3. Cache & Memory (Hiệu năng)

| Cấu Trúc | Mô tả | Ứng dụng |
|----------|-------|----------|
| **LRU Cache** | Least Recently Used | Redis, browser cache, API response caching |
| **LFU Cache** | Least Frequently Used | CDN caching, database query cache |

---

## ⚡ PHẦN 2: THUẬT TOÁN (Algorithms)

### 2.1. Tìm Kiếm (Searching)

| Thuật Toán | Độ Phức Tạp | Ứng Dụng |
|------------|-------------|----------|
| **Linear Search** | O(n) | Tìm kiếm đơn giản trong mảng nhỏ |
| **Binary Search** | O(log n) | Tìm kiếm trong sorted array (pagination, ID lookup) |
| **DFS (Depth-First Search)** | O(V+E) | Duyệt DOM, file system, maze solving |
| **BFS (Breadth-First Search)** | O(V+E) | Shortest path (unweighted), social network levels, level-order traversal |

### 2.2. Sắp Xếp (Sorting)

| Thuật Toán | Độ Phức Tạp | Ứng Dụng |
|------------|-------------|----------|
| **Quick Sort** | O(n log n) | Sort dữ liệu lớn (table sorting) |
| **Merge Sort** | O(n log n) | Stable sort, external sorting |
| **Heap Sort** | O(n log n) | Priority-based sorting |
| **Counting Sort / Radix Sort** | O(n+k) | Sort số nguyên, ranking systems |

### 2.3. Thuật Toán Đồ Thị

| Thuật Toán | Ứng Dụng |
|------------|----------|
| **Dijkstra** | Shortest path (GPS, routing API) |
| **A* (A-Star)** | Pathfinding game, map navigation |
| **Topological Sort** | Task scheduling, dependency resolution (npm, build tools) |
| **Minimum Spanning Tree (Kruskal/Prim)** | Network design, clustering |
| **Strongly Connected Components** | Phân tích community trong social network |

### 2.4. Thuật Toán Chuỗi (String Algorithms)

| Thuật Toán | Ứng Dụng |
|------------|----------|
| **KMP / Rabin-Karp** | Pattern matching, search engine |
| **Levenshtein Distance** | Fuzzy search, spell correction |
| **Longest Common Subsequence (LCS)** | Diff tool (Git), version comparison |
| **Suffix Array / Suffix Tree** | Full-text search, DNA sequencing |

### 2.5. Quy Hoạch Động (Dynamic Programming)

| Bài Toán | Ứng Dụng |
|----------|----------|
| **Knapsack** | Resource allocation, ad placement |
| **Longest Increasing Subsequence** | Timeline optimization |
| **Edit Distance** | Auto-correct, diff algorithms |
| **Fibonacci / Memoization** | Recursive API calls, caching |

---

## 🏗️ PHẦN 3: DSA THEO TỪNG THÀNH PHẦN WEB APP

### Frontend (React/Vue/Angular)

```
├── Virtual DOM → Tree diffing (DFS/BFS)
├── State Management → Hash Map, Observer Pattern
├── Routing → Trie (prefix matching)
├── Infinite Scroll → Queue + Pagination
├── Auto-complete → Trie + Debounce
├── Drag & Drop → Linked List reordering
└── Form Validation → Stack (parentheses matching)
```

### Backend (Node.js/Python/Go)

```
├── API Rate Limiting → Sliding Window (Queue/Deque)
├── Authentication → Hash Map (JWT blacklist)
├── Database Indexing → B-Tree, Hash Index
├── Message Queue → Priority Queue, Circular Buffer
├── Load Balancing → Round Robin, Weighted Random
├── Caching → LRU/LFU Cache
└── Session Store → Hash Map + TTL
```

### Database

```
├── Indexing → B-Tree, B+ Tree, Hash Index
├── Full-text Search → Inverted Index, Trie
├── Join Operations → Hash Join, Merge Join
├── Query Optimization → Dynamic Programming
└── Replication/Sharding → Consistent Hashing
```

### DevOps & Infrastructure

```
├── Load Balancer → Consistent Hashing
├── CDN → LRU Cache, Geospatial Indexing
├── Log Aggregation → Merge Sort (external)
├── Monitoring → Sliding Window, Top-K (Heap)
└── CI/CD Pipeline → Topological Sort (dependency)
```
