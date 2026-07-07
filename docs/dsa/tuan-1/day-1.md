# Day 1: Hash Map + User Registration

> 💡 **Pattern ngày hôm nay**: *"Mọi thứ đều bắt đầu từ cấu trúc dữ liệu đúng — chọn sai cấu trúc = chọn sai nền móng nhà."*

## 🎬 Tình Huống ConnectMe

> *"CEO gọi họp khẩn cấp: 'Chúng ta vừa lên Product Hunt, traffic tăng 10x! Trang đăng ký bị trùng email — có user đăng ký 3 lần cùng 1 email. Fix ngay!' Bạn, CTO duy nhất của ConnectMe, phải chọn cấu trúc dữ liệu nào để check email trùng lặp nhanh nhất?"*

**Tuần này:** Foundation | **Ngày:** 1/30 | **Độ khó:** Easy | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Hash Map / Set

### 1.1. Khái niệm cốt lõi

**Analogy:** Tủ locker siêu thị — mỗi ngăn có số (key), bỏ đồ vào (value), lấy ra ngay lập tức. Không cần đi tìm từng ngăn — biết số là mở ngay.

**Hash Map** (còn gọi Hash Table, Dictionary, Object) là cấu trúc dữ liệu lưu trữ cặp **key-value**, cho phép truy cập dữ liệu trong thời gian hằng số.

**Cách hoạt động:**
```
Input: key = "alice@connectme.com"
   ↓
Hash Function: hash("alice@connectme.com") → 42
   ↓
Bucket[42] = { email: "alice@connectme.com", name: "Alice" }
   ↓
Output: O(1) lookup!
```

### 1.2. Big O Analysis

| Thao tác | Average Case | Worst Case | Giải thích |
|----------|-------------|------------|------------|
| Insert | O(1) | O(n) | Worst case khi tất cả key hash về cùng bucket (collision) |
| Search | O(1) | O(n) | Average O(1) vì hash function phân bố đều |
| Delete | O(1) | O(n) | Tương tự search |
| Space | O(n) | O(n) | Lưu n phần tử |

**Khi nào dùng Hash Map?**
- ✅ Cần lookup nhanh theo key → O(1)
- ✅ Đếm tần suất (frequency counting)
- ✅ Loại bỏ duplicate
- ✅ Cache/Session store

**Khi nào KHÔNG dùng?**
- ❌ Cần dữ liệu có thứ tự → Dùng Tree/Sorted Array
- ❌ Cần range query (tìm tất cả user từ A-M) → Dùng B-Tree
- ❌ Memory rất giới hạn → Hash Map cần thêm memory cho hash table

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
// Hash Map cho ConnectMe User Registration
// insert: O(1), search: O(1), delete: O(1)

class UserStore {
  constructor() {
    this.users = new Map();        // email → user data
    this.emailSet = new Set();     // fast duplicate check
  }

  // Đăng ký user mới — O(1)
  register(email, userData) {
    if (this.emailSet.has(email)) {
      return { success: false, error: "Email đã tồn tại!" };
    }
    
    const user = {
      id: crypto.randomUUID(),
      email,
      ...userData,
      createdAt: new Date().toISOString()
    };
    
    this.users.set(email, user);
    this.emailSet.add(email);
    
    return { success: true, user };
  }

  // Tìm user theo email — O(1)
  findByEmail(email) {
    return this.users.get(email) || null;
  }

  // Check email tồn tại — O(1)
  emailExists(email) {
    return this.emailSet.has(email);
  }

  // Xóa user — O(1)
  deleteUser(email) {
    this.users.delete(email);
    this.emailSet.delete(email);
  }
}

// === Test Cases ===
const store = new UserStore();

// Đăng ký thành công
console.log(store.register("alice@connectme.com", { name: "Alice" }));
// { success: true, user: { id: "...", email: "alice@...", name: "Alice" } }

// Đăng ký trùng email → fail
console.log(store.register("alice@connectme.com", { name: "Alice Fake" }));
// { success: false, error: "Email đã tồn tại!" }

// Lookup O(1)
console.log(store.findByEmail("alice@connectme.com"));
// { id: "...", email: "alice@...", name: "Alice" }
```

```python [Python]
import uuid
from datetime import datetime

class UserStore:
    def __init__(self):
        self.users: dict = {}        # email → user data
        self.email_set: set = set()  # fast duplicate check

    def register(self, email: str, user_data: dict) -> dict:
        """Đăng ký user mới — O(1)"""
        if email in self.email_set:
            return {"success": False, "error": "Email đã tồn tại!"}
        
        user = {
            "id": str(uuid.uuid4()),
            "email": email,
            **user_data,
            "created_at": datetime.now().isoformat()
        }
        
        self.users[email] = user
        self.email_set.add(email)
        
        return {"success": True, "user": user}

    def find_by_email(self, email: str):
        """Tìm user theo email — O(1)"""
        return self.users.get(email)

    def email_exists(self, email: str) -> bool:
        """Check email tồn tại — O(1)"""
        return email in self.email_set

    def delete_user(self, email: str):
        """Xóa user — O(1)"""
        self.users.pop(email, None)
        self.email_set.discard(email)


# === Test Cases ===
store = UserStore()
print(store.register("alice@connectme.com", {"name": "Alice"}))
print(store.register("alice@connectme.com", {"name": "Fake"}))  # Fail!
print(store.find_by_email("alice@connectme.com"))
```

```typescript [TypeScript]
interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

interface RegisterResult {
  success: boolean;
  user?: User;
  error?: string;
}

class UserStore {
  private users: Map<string, User> = new Map();
  private emailSet: Set<string> = new Set();

  register(email: string, userData: { name: string }): RegisterResult {
    if (this.emailSet.has(email)) {
      return { success: false, error: "Email đã tồn tại!" };
    }

    const user: User = {
      id: crypto.randomUUID(),
      email,
      name: userData.name,
      createdAt: new Date().toISOString(),
    };

    this.users.set(email, user);
    this.emailSet.add(email);

    return { success: true, user };
  }

  findByEmail(email: string): User | undefined {
    return this.users.get(email);
  }

  emailExists(email: string): boolean {
    return this.emailSet.has(email);
  }
}
```

:::

---

## 🏗️ Phần 2: System Design — User Registration System

### 2.1. Problem Analysis

**Yêu cầu chức năng:**
- Đăng ký user mới với email unique
- Check email trùng lặp nhanh
- Session management sau khi đăng ký

**Yêu cầu phi chức năng:**
- QPS: 1,000 write/s, 10,000 read/s
- Latency: p99 < 50ms
- Availability: 99.9%

### 2.2. High-Level Design

```mermaid
graph TD
    A[Client Browser] -->|POST /api/register| B[API Gateway]
    B -->|Rate Limit| C[User Service]
    C -->|1. Check duplicate| D[(Redis Cache)]
    D -->|Cache miss| E[(PostgreSQL)]
    C -->|2. Write user| E
    C -->|3. Invalidate cache| D
    E -->|Read replica| F[(Read Replica)]
    C -->|4. Create session| G[(Redis Session Store)]
    C -->|5. Send welcome email| H[Email Queue]
```

### 2.3. Deep Dive: Database Design

```sql
-- Users table với Hash Index cho O(1) email lookup
CREATE TABLE users (
    id          BIGSERIAL PRIMARY KEY,
    email       VARCHAR(255) UNIQUE NOT NULL,
    username    VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at  TIMESTAMP DEFAULT NOW(),
    updated_at  TIMESTAMP DEFAULT NOW()
);

-- Hash Index: O(1) equality lookup (không hỗ trợ range query)
CREATE INDEX idx_users_email_hash ON users USING HASH (email);

-- B-Tree Index: cho username search + sorting
CREATE INDEX idx_users_username ON users (username);
```

### 2.4. Trade-offs

| Approach | Pros | Cons | Khi nào dùng |
|----------|------|------|--------------|
| Hash Index | O(1) lookup, nhanh nhất cho equality | Không range query, không sort | Email lookup, session key |
| B-Tree Index | Range query, sorting, versatile | Chậm hơn Hash cho equality (O(log n)) | Username search, timeline |
| Bloom Filter | Space-efficient, O(1) | False positive possible | Pre-check trước khi query DB |
| In-memory Set | Fastest, O(1) | Limited by RAM | Cache layer, small datasets |

---

## 🔗 Phần 3: Kết Nối DSA ↔ System Design

```
Hash Map ──► Email Index ──► O(1) duplicate detection
Hash Map ──► Session Store ──► O(1) auth check mỗi request
Hash Set ──► Bloom Filter ──► Pre-check trước DB query
Hash Map ──► Rate Limiter (Day 19) ──► O(1) request counting
```

**Insight quan trọng:** Trong production, Hash Map xuất hiện ở MỌI layer:
- **Frontend:** `Object` / `Map` cho state management
- **Backend:** `Redis` = distributed Hash Map
- **Database:** Hash Index cho O(1) lookup
- **Infrastructure:** Consistent Hashing cho load balancing (Day 20)

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Email Duplicate Detection (Easy)
**Đề bài:** Cho mảng 1 triệu email. Tìm tất cả email bị trùng.

```javascript
function findDuplicateEmails(emails) {
  // TODO: Dùng Set hoặc Map
  // Return: mảng các email bị trùng
}

// Test
const emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com", "b@x.com"];
console.log(findDuplicateEmails(emails)); 
// ["a@x.com", "b@x.com"]
```
:::

::: warning 🎯 Bài tập 2: Session Store với TTL (Medium)
**Đề bài:** Implement Hash Map có tự động xóa entry sau 30 phút.

```javascript
class SessionStore {
  constructor(ttlMs = 30 * 60 * 1000) {
    // TODO: Implement with TTL
  }
  
  set(sessionId, userData) { /* TODO */ }
  get(sessionId) { /* TODO: return null if expired */ }
  cleanup() { /* TODO: remove all expired sessions */ }
}
```

**Hint:** Lưu thêm `expiresAt` timestamp. `get()` check nếu expired thì xóa và return null.
:::

::: danger 🎯 Bài tập 3: Two Sum — LeetCode #1 (Interview Classic)
**Đề bài:** Cho mảng số và target. Tìm 2 số có tổng bằng target.

```javascript
function twoSum(nums, target) {
  // TODO: Dùng Hash Map → O(n) thay vì brute force O(n²)
  // Hint: Với mỗi num, check xem (target - num) có trong Map không
}

// Test
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
```

**Tại sao đây là bài kinh điển?** Vì nó demo chính xác sức mạnh của Hash Map: biến O(n²) thành O(n).
:::

---

## 📋 Checklist Tự Đánh Giá

- [ ] Tôi có thể giải thích Hash Map cho người mới trong 2 phút
- [ ] Tôi có thể implement Hash Map từ đầu không cần reference
- [ ] Tôi hiểu sự khác biệt giữa Hash Index và B-Tree Index
- [ ] Tôi có thể vẽ system diagram cho User Registration
- [ ] Tôi có thể trả lời "What if traffic tăng 10x?"

## 🔗 Tài Nguyên Tham Khảo

| Nguồn | Link | Mô tả |
|-------|------|-------|
| LeetCode | [Two Sum](https://leetcode.com/problems/two-sum/) | Bài kinh điển Hash Map |
| LeetCode | [Valid Anagram](https://leetcode.com/problems/valid-anagram/) | Counting frequency |
| LeetCode | [Group Anagrams](https://leetcode.com/problems/group-anagrams/) | Hash Map grouping |
| Visualgo | [Hash Table](https://visualgo.net/en/hashtable) | Trực quan hóa Hash Map |

## 📝 Ghi Chú Cá Nhân

> **"Khi nào dùng Hash Map?"**
> - [ ] Khi cần lookup O(1) theo key
> - [ ] Khi cần đếm frequency
> - [ ] Khi cần cache/memoization
> - [ ] _______________

---

> 💬 *"The best data structure is the one that matches your access pattern. Hash Map matches 80% of them."*

**Ngày tiếp theo:** [Day 2: Array + Sorting + Feed →](/dsa/tuan-1/day-2)
