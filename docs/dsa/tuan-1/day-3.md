# Day 3: Tree + Comment Thread System

> 💡 **Pattern ngày hôm nay**: *"Mọi thứ đều bắt đầu từ cấu trúc dữ liệu đúng — chọn sai cấu trúc = chọn sai nền móng nhà."*

## 🎬 Tình Huống ConnectMe

> *"User bắt đầu comment trên bài viết, nhưng yêu cầu phải reply lồng nhau như Facebook. Hiện tại comment chỉ là flat list — không có khái niệm 'trả lời ai'. PM nói: 'Phải làm nested comments, tối đa 5 level sâu!'"*

**Tuần này:** Foundation | **Ngày:** 3/30 | **Độ khó:** Easy | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — N-ary Tree

### 1.1. Khái niệm cốt lõi

**Analogy:** Gia phả họ — mỗi người có nhiều con, tìm tổ tiên phải đi ngược lên. Comment thread chính xác là một cây gia phả: mỗi comment gốc là "tổ tiên", reply là "con cháu".

```
Comment Root: "Bài viết hay quá!"           ← Root node
├── Reply 1: "Đồng ý!"                      ← Child
│   ├── Reply 1.1: "Tôi cũng vậy"          ← Grandchild
│   └── Reply 1.2: "@Alice cảm ơn"          ← Grandchild
├── Reply 2: "Cho hỏi thêm..."              ← Child
│   └── Reply 2.1: "Mình giải thích nhé"    ← Grandchild
└── Reply 3: "Share cho bạn bè"             ← Child
```

### 1.2. Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Traverse (hiển thị thread) | O(n) | Duyệt tất cả n comments |
| Insert (thêm reply) | O(1) | Biết parent → thêm vào children list |
| Find (tìm comment) | O(n) | Worst case duyệt hết cây |
| Delete (xóa + subtree) | O(k) | k = số node trong subtree |
| Depth | O(d) | d = depth (giới hạn = 5) |

**Khi nào dùng Tree?**
- ✅ Dữ liệu phân cấp (comments, folders, org chart, DOM)
- ✅ Cần traverse theo thứ tự (pre-order, post-order)
- ✅ Parent-child relationship rõ ràng

**Khi nào KHÔNG dùng?**
- ❌ Dữ liệu flat, không có hierarchy → Dùng Array
- ❌ Cần tìm kiếm nhanh → Dùng Hash Map hoặc BST
- ❌ Relationship many-to-many → Dùng Graph

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
// Comment Thread System cho ConnectMe
// N-ary Tree: mỗi node có nhiều children

class CommentNode {
  constructor(id, userId, content, parentId = null) {
    this.id = id;
    this.userId = userId;
    this.content = content;
    this.parentId = parentId;
    this.children = [];         // N-ary: nhiều children
    this.createdAt = new Date().toISOString();
    this.likes = 0;
    this.depth = 0;
  }
}

class CommentThread {
  constructor(postId, maxDepth = 5) {
    this.postId = postId;
    this.maxDepth = maxDepth;
    this.roots = [];             // Top-level comments
    this.nodeMap = new Map();    // O(1) lookup bằng Hash Map!
  }

  // Thêm comment — O(1) vì có nodeMap
  addComment(id, userId, content, parentId = null) {
    const node = new CommentNode(id, userId, content, parentId);

    if (parentId === null) {
      // Top-level comment
      node.depth = 0;
      this.roots.push(node);
    } else {
      // Reply
      const parent = this.nodeMap.get(parentId);
      if (!parent) throw new Error("Parent comment không tồn tại");
      if (parent.depth >= this.maxDepth) {
        throw new Error(`Không thể reply sâu hơn ${this.maxDepth} level`);
      }
      node.depth = parent.depth + 1;
      parent.children.push(node);
    }

    this.nodeMap.set(id, node);
    return node;
  }

  // Hiển thị thread — Pre-order DFS O(n)
  display(nodes = this.roots, indent = 0) {
    const result = [];
    for (const node of nodes) {
      result.push({
        indent,
        text: `${"  ".repeat(indent)}${node.depth > 0 ? "└─ " : ""}${node.content}`,
        node,
      });
      result.push(...this.display(node.children, indent + 1));
    }
    return result;
  }

  // Đếm tổng comments — O(n)
  countAll() {
    return this.nodeMap.size;
  }

  // Xóa comment + tất cả replies — O(k)
  deleteComment(commentId) {
    const node = this.nodeMap.get(commentId);
    if (!node) return false;

    // Xóa tất cả children (DFS)
    const deleteSubtree = (n) => {
      for (const child of n.children) {
        deleteSubtree(child);
      }
      this.nodeMap.delete(n.id);
    };

    deleteSubtree(node);

    // Xóa khỏi parent
    if (node.parentId === null) {
      this.roots = this.roots.filter(r => r.id !== commentId);
    } else {
      const parent = this.nodeMap.get(node.parentId);
      if (parent) {
        parent.children = parent.children.filter(c => c.id !== commentId);
      }
    }
    return true;
  }
}

// === Test ===
const thread = new CommentThread("post-123");
thread.addComment("c1", "alice", "Bài viết hay quá!");
thread.addComment("c2", "bob", "Đồng ý!", "c1");
thread.addComment("c3", "carol", "Tôi cũng vậy", "c2");
thread.addComment("c4", "dave", "Cho hỏi thêm...", "c1");
thread.addComment("c5", "eve", "Share cho bạn bè", null);

const display = thread.display();
display.forEach(d => console.log(d.text));
// Bài viết hay quá!
//   └─ Đồng ý!
//     └─ Tôi cũng vậy
//   └─ Cho hỏi thêm...
// Share cho bạn bè
```

```python [Python]
from dataclasses import dataclass, field
from typing import Optional
from datetime import datetime

@dataclass
class CommentNode:
    id: str
    user_id: str
    content: str
    parent_id: Optional[str] = None
    children: list = field(default_factory=list)
    created_at: str = field(default_factory=lambda: datetime.now().isoformat())
    depth: int = 0

class CommentThread:
    def __init__(self, post_id: str, max_depth: int = 5):
        self.post_id = post_id
        self.max_depth = max_depth
        self.roots: list[CommentNode] = []
        self.node_map: dict[str, CommentNode] = {}  # O(1) lookup

    def add_comment(self, id: str, user_id: str, content: str, parent_id: str = None) -> CommentNode:
        node = CommentNode(id=id, user_id=user_id, content=content, parent_id=parent_id)

        if parent_id is None:
            node.depth = 0
            self.roots.append(node)
        else:
            parent = self.node_map.get(parent_id)
            if not parent:
                raise ValueError("Parent comment không tồn tại")
            if parent.depth >= self.max_depth:
                raise ValueError(f"Không thể reply sâu hơn {self.max_depth} level")
            node.depth = parent.depth + 1
            parent.children.append(node)

        self.node_map[id] = node
        return node

    def display(self, nodes=None, indent=0) -> list[str]:
        if nodes is None:
            nodes = self.roots
        lines = []
        for node in nodes:
            prefix = "  " * indent + ("└─ " if node.depth > 0 else "")
            lines.append(f"{prefix}{node.content}")
            lines.extend(self.display(node.children, indent + 1))
        return lines


# === Test ===
thread = CommentThread("post-123")
thread.add_comment("c1", "alice", "Bài viết hay quá!")
thread.add_comment("c2", "bob", "Đồng ý!", "c1")
thread.add_comment("c3", "carol", "Tôi cũng vậy", "c2")

for line in thread.display():
    print(line)
```

```typescript [TypeScript]
interface Comment {
  id: string;
  userId: string;
  content: string;
  parentId: string | null;
  children: Comment[];
  createdAt: string;
  depth: number;
}

class CommentThread {
  private roots: Comment[] = [];
  private nodeMap = new Map<string, Comment>();

  constructor(
    private postId: string,
    private maxDepth = 5
  ) {}

  addComment(id: string, userId: string, content: string, parentId: string | null = null): Comment {
    const node: Comment = {
      id, userId, content, parentId,
      children: [],
      createdAt: new Date().toISOString(),
      depth: 0,
    };

    if (!parentId) {
      this.roots.push(node);
    } else {
      const parent = this.nodeMap.get(parentId);
      if (!parent) throw new Error("Parent not found");
      if (parent.depth >= this.maxDepth) throw new Error("Max depth reached");
      node.depth = parent.depth + 1;
      parent.children.push(node);
    }

    this.nodeMap.set(id, node);
    return node;
  }
}
```

:::

---

## 🏗️ Phần 2: System Design — Nested Comment Storage

### 2.1. Ba cách lưu Tree trong Database

| Approach | Cách lưu | Insert | Read Thread | Move Subtree |
|----------|----------|--------|-------------|-------------|
| **Adjacency List** | Mỗi row có `parent_id` | O(1) ✅ | O(n) recursive query ❌ | O(1) ✅ |
| **Nested Set** | Mỗi row có `left`, `right` | O(n) rebuild ❌ | O(1) range query ✅ | O(n) ❌ |
| **Materialized Path** | Mỗi row có `path = /1/3/7/` | O(1) ✅ | O(n) LIKE query ⚠️ | O(k) update paths ⚠️ |

### 2.2. Recommended: Adjacency List + Recursive CTE

```sql
-- Schema đơn giản nhất
CREATE TABLE comments (
    id          BIGSERIAL PRIMARY KEY,
    post_id     BIGINT NOT NULL,
    parent_id   BIGINT REFERENCES comments(id),
    user_id     BIGINT NOT NULL,
    content     TEXT NOT NULL,
    depth       INT DEFAULT 0,
    created_at  TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_comments_post ON comments (post_id, created_at);
CREATE INDEX idx_comments_parent ON comments (parent_id);

-- Lấy toàn bộ thread bằng Recursive CTE
WITH RECURSIVE thread AS (
    -- Base: top-level comments
    SELECT id, parent_id, content, depth, created_at
    FROM comments
    WHERE post_id = 123 AND parent_id IS NULL
    
    UNION ALL
    
    -- Recursive: children
    SELECT c.id, c.parent_id, c.content, c.depth, c.created_at
    FROM comments c
    JOIN thread t ON c.parent_id = t.id
    WHERE c.depth <= 5
)
SELECT * FROM thread ORDER BY created_at;
```

### 2.3. High-Level Architecture

```mermaid
graph TD
    A[Client] -->|GET /posts/123/comments| B[API Gateway]
    B --> C[Comment Service]
    C -->|Check cache| D[(Redis - cached thread)]
    D -->|Miss| E[(PostgreSQL)]
    E -->|Recursive CTE| F[Thread Result]
    C -->|Build tree in memory| G[N-ary Tree]
    G -->|JSON response| A
    
    H[Client] -->|POST /comments| C
    C -->|Insert row| E
    C -->|Invalidate cache| D
```

---

## 🔗 Phần 3: Kết Nối DSA ↔ System Design

```
N-ary Tree     ──► Comment Thread    ──► Nested replies
DFS Pre-order  ──► Display Thread    ──► Render in order
Hash Map       ──► nodeMap           ──► O(1) parent lookup
Recursive CTE  ──► SQL equivalent    ──► Database-level DFS
```

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Maximum Depth of Comment Thread (Easy)
Tìm comment nào sâu nhất trong thread. Return depth.
:::

::: warning 🎯 Bài tập 2: Flatten Thread cho Mobile (Medium)
Mobile app không hiển thị được nested > 3 levels. Flatten tất cả comment sâu hơn 3 thành reply trực tiếp với prefix `@username`.
:::

::: danger 🎯 Bài tập 3: Real-time Comment Updates (Hard)
Khi user A reply comment, user B đang xem thread phải thấy ngay. Thiết kế WebSocket + caching strategy.
:::

---

## 📋 Checklist Tự Đánh Giá

- [ ] Tôi hiểu N-ary Tree và so sánh với Binary Tree
- [ ] Tôi có thể implement comment thread từ đầu
- [ ] Tôi biết 3 cách lưu tree trong database và trade-offs
- [ ] Tôi có thể viết Recursive CTE trong SQL
- [ ] Tôi có thể trả lời "Tại sao không dùng Nested Set?"

## 🔗 Tài Nguyên

| Nguồn | Link | Mô tả |
|-------|------|-------|
| LeetCode | [N-ary Tree Preorder](https://leetcode.com/problems/n-ary-tree-preorder-traversal/) | Tree traversal |
| LeetCode | [Max Depth N-ary Tree](https://leetcode.com/problems/maximum-depth-of-n-ary-tree/) | Tree depth |

---

> 💬 *"The best code is no code. The second best is O(1)."*

**Ngày tiếp theo:** [Day 4: Trie + Search User →](/dsa/tuan-1/day-4)
