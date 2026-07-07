# Day 4: Trie + User Search Autocomplete

> 💡 **Pattern ngày hôm nay**: *"Mọi thứ đều bắt đầu từ cấu trúc dữ liệu đúng — chọn sai cấu trúc = chọn sai nền móng nhà."*

## 🎬 Tình Huống ConnectMe

> *"Có 1M users rồi! Search user phải nhanh, gõ 2 chữ là ra tên! PM muốn @mentions feature — gõ '@al' phải hiện 'Alice, Albert, Alex...' trong < 20ms. Dùng LIKE '%al%' trong PostgreSQL thì chậm kinh khủng!"*

**Tuần này:** Foundation | **Ngày:** 4/30 | **Độ khó:** Easy | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Trie (Prefix Tree)

### 1.1. Khái niệm cốt lõi

**Analogy:** Từ điển tra theo vần — muốn tìm "algorithm", bạn lật đến trang 'a', rồi 'al', rồi 'alg'... Không cần đọc hết quyển sách. Trie hoạt động y hệt!

```
         root
        /  |  \
       a   b   c
      / \      |
     l   n     a
    / \   \    |
   i   e   n  r
   |   |      |
   c   x     o
   |         |
   e         l
   
Search "al" → Tất cả: ["alice", "alex"]
Search "an" → Tất cả: ["ann"]
```

### 1.2. Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Insert | O(m) | m = chiều dài string |
| Search exact | O(m) | Theo từng ký tự |
| Prefix search | O(m + k) | m = prefix length, k = số kết quả |
| Space | O(ALPHABET × N × m) | Worst case, nhưng prefix sharing giảm đáng kể |

**Khi nào dùng Trie?**
- ✅ Autocomplete / search suggestions
- ✅ Spell checker
- ✅ IP routing (longest prefix match)
- ✅ T9 predictive text

**Khi nào KHÔNG dùng?**
- ❌ Exact match only → Hash Map nhanh hơn O(1) vs O(m)
- ❌ Substring search ("xyz" trong "abcxyz") → Dùng Suffix Tree hoặc Inverted Index
- ❌ Memory-constrained → Trie tốn nhiều memory

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
// Trie Autocomplete cho ConnectMe @mentions
// Insert: O(m), Search prefix: O(m + k)

class TrieNode {
  constructor() {
    this.children = {};       // char → TrieNode
    this.isEnd = false;       // đánh dấu cuối từ
    this.userData = null;     // lưu user data tại leaf
    this.frequency = 0;       // cho ranking gợi ý
  }
}

class AutocompleteTrie {
  constructor() {
    this.root = new TrieNode();
  }

  // Insert username — O(m)
  insert(username, userData = null) {
    let node = this.root;
    const normalized = username.toLowerCase();
    
    for (const char of normalized) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }
      node = node.children[char];
    }
    
    node.isEnd = true;
    node.userData = userData;
    node.frequency++;
  }

  // Tìm tất cả username bắt đầu bằng prefix — O(m + k)
  searchPrefix(prefix, limit = 10) {
    let node = this.root;
    const normalized = prefix.toLowerCase();
    
    // Navigate đến prefix node
    for (const char of normalized) {
      if (!node.children[char]) return []; // Không tìm thấy
      node = node.children[char];
    }
    
    // DFS thu thập tất cả kết quả
    const results = [];
    this._collectWords(node, normalized, results, limit);
    
    // Sort theo frequency (phổ biến nhất trước)
    return results.sort((a, b) => b.frequency - a.frequency).slice(0, limit);
  }

  _collectWords(node, prefix, results, limit) {
    if (results.length >= limit) return;
    
    if (node.isEnd) {
      results.push({
        username: prefix,
        userData: node.userData,
        frequency: node.frequency
      });
    }
    
    for (const [char, childNode] of Object.entries(node.children)) {
      this._collectWords(childNode, prefix + char, results, limit);
    }
  }

  // Check tồn tại — O(m)
  exists(username) {
    let node = this.root;
    for (const char of username.toLowerCase()) {
      if (!node.children[char]) return false;
      node = node.children[char];
    }
    return node.isEnd;
  }
}

// === Test: @mentions cho ConnectMe ===
const trie = new AutocompleteTrie();

// Bulk insert 
const users = [
  { username: "alice", name: "Alice Nguyen" },
  { username: "albert", name: "Albert Tran" },
  { username: "alex", name: "Alex Le" },
  { username: "bob", name: "Bob Pham" },
  { username: "carol", name: "Carol Vo" },
  { username: "alan", name: "Alan Do" },
];

users.forEach(u => trie.insert(u.username, u));

// Search prefix "al" → tất cả user bắt đầu bằng "al"
console.log(trie.searchPrefix("al"));
// [{ username: "alice", ... }, { username: "albert", ... }, { username: "alex", ... }, { username: "alan", ... }]

console.log(trie.searchPrefix("b"));
// [{ username: "bob", ... }]

console.log(trie.exists("alice")); // true
console.log(trie.exists("alicex")); // false
```

```python [Python]
class TrieNode:
    def __init__(self):
        self.children: dict[str, 'TrieNode'] = {}
        self.is_end: bool = False
        self.user_data = None
        self.frequency: int = 0

class AutocompleteTrie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, username: str, user_data=None):
        """Insert username — O(m)"""
        node = self.root
        for char in username.lower():
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True
        node.user_data = user_data
        node.frequency += 1

    def search_prefix(self, prefix: str, limit: int = 10) -> list:
        """Tìm tất cả username bắt đầu bằng prefix — O(m + k)"""
        node = self.root
        normalized = prefix.lower()
        
        for char in normalized:
            if char not in node.children:
                return []
            node = node.children[char]
        
        results = []
        self._collect(node, normalized, results, limit)
        return sorted(results, key=lambda x: -x["frequency"])[:limit]

    def _collect(self, node, prefix, results, limit):
        if len(results) >= limit:
            return
        if node.is_end:
            results.append({
                "username": prefix,
                "user_data": node.user_data,
                "frequency": node.frequency
            })
        for char, child in node.children.items():
            self._collect(child, prefix + char, results, limit)


# Test
trie = AutocompleteTrie()
for u in ["alice", "albert", "alex", "bob", "carol", "alan"]:
    trie.insert(u, {"name": u.capitalize()})

print(trie.search_prefix("al"))
# [{"username": "alice", ...}, {"username": "albert", ...}, ...]
```

```typescript [TypeScript]
class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEnd = false;
  userData: any = null;
  frequency = 0;
}

class AutocompleteTrie {
  private root = new TrieNode();

  insert(username: string, userData?: any): void {
    let node = this.root;
    for (const char of username.toLowerCase()) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }
      node = node.children.get(char)!;
    }
    node.isEnd = true;
    node.userData = userData;
    node.frequency++;
  }

  searchPrefix(prefix: string, limit = 10): Array<{ username: string; userData: any }> {
    let node = this.root;
    for (const char of prefix.toLowerCase()) {
      if (!node.children.has(char)) return [];
      node = node.children.get(char)!;
    }
    const results: any[] = [];
    this.collect(node, prefix.toLowerCase(), results, limit);
    return results.sort((a, b) => b.frequency - a.frequency).slice(0, limit);
  }

  private collect(node: TrieNode, prefix: string, results: any[], limit: number): void {
    if (results.length >= limit) return;
    if (node.isEnd) results.push({ username: prefix, userData: node.userData, frequency: node.frequency });
    for (const [char, child] of node.children) {
      this.collect(child, prefix + char, results, limit);
    }
  }
}
```

:::

---

## 🏗️ Phần 2: System Design — Search Autocomplete API

### 2.1. Architecture

```mermaid
graph LR
    A[Client] -->|"@al" + debounce 300ms| B[API Gateway]
    B -->|GET /api/search?q=al| C[Search Service]
    C -->|Check| D[(Redis Cache)]
    D -->|Hit| C
    D -->|Miss| E[Trie in Memory]
    E -->|Results| C
    C -->|Cache 60s| D
    C -->|Response < 20ms| A
```

### 2.2. Debounce — Frontend Optimization

```javascript
// Không gọi API mỗi keystroke — đợi user ngừng gõ 300ms
function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const searchUsers = debounce(async (query) => {
  if (query.length < 2) return; // Minimum 2 ký tự
  const res = await fetch(`/api/search?q=${query}&limit=10`);
  const users = await res.json();
  renderSuggestions(users);
}, 300);
```

### 2.3. Trade-offs

| Approach | Response Time | Memory | Update Speed |
|----------|-------------|--------|-------------|
| Trie in Memory | < 5ms ✅ | High (RAM) | O(m) ✅ |
| Redis ZRANGEBYLEX | < 10ms ✅ | Medium | O(log n) ✅ |
| PostgreSQL LIKE | 50-500ms ❌ | Low | N/A |
| Elasticsearch | 10-50ms ✅ | High (cluster) | Near real-time |

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Implement Trie — LeetCode #208 (Easy)
Implement `insert(word)`, `search(word)`, `startsWith(prefix)`.
:::

::: warning 🎯 Bài tập 2: Top 5 Autocomplete (Medium)
Mỗi lần user click vào gợi ý, tăng frequency. Return top 5 gợi ý theo frequency.
:::

::: danger 🎯 Bài tập 3: Distributed Trie (Hard)
100M usernames, 1 server không đủ RAM. Thiết kế shard Trie theo first character (a-z → 26 shards).
:::

---

## 📋 Checklist Tự Đánh Giá

- [ ] Tôi hiểu Trie vs Hash Map và khi nào dùng cái nào
- [ ] Tôi có thể implement Trie với insert + prefix search
- [ ] Tôi hiểu tại sao debounce quan trọng cho autocomplete
- [ ] Tôi có thể thiết kế search autocomplete API
- [ ] Tôi có thể trả lời "100M users thì Trie có fit trong RAM không?"

---

> 💬 *"Cache invalidation and naming things — two hard problems. DSA makes the third one easier."*

**Ngày tiếp theo:** [Day 5: Stack + Undo/Redo →](/dsa/tuan-1/day-5)
