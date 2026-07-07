# Day 10: Graph + BFS + Mutual Friends

> 💡 **Pattern tuần này**: *"Scale không phải là chạy nhanh hơn — là chọn đúng cách tổ chức dữ liệu để không phải chạy lại từ đầu."*

## 🎬 Tình Huống ConnectMe

> *"User A vào profile User B và muốn biết họ có bạn chung nào không. Dữ liệu bạn bè hiện tại là một mảng `followers` khổng lồ. Việc query 'Tìm những người vừa là bạn của A, vừa là bạn của B' qua SQL đang bị timeout vì JOIN bảng quá nhiều. Làm sao để tìm 'Bạn Chung' nhanh chóng?"*

**Tuần này:** Scale | **Ngày:** 10/30 | **Độ khó:** Medium | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Graph & BFS (Breadth-First Search)

### 1.1. Khái niệm cốt lõi

**Graph (Đồ thị)** là cấu trúc biểu diễn các **Đỉnh (Nodes/Vertices)** kết nối với nhau bằng các **Cạnh (Edges)**.
- Mạng xã hội là một Graph khổng lồ: Node = User, Edge = Follow/Friendship.

**BFS (Breadth-First Search - Duyệt theo chiều rộng):**
Analogy: Ném hòn đá xuống mặt hồ. Gợn sóng lan tỏa ra xung quanh theo từng vòng (level).
- Level 0: Chính bạn
- Level 1: Bạn bè của bạn (Bạn cấp 1)
- Level 2: Bạn của bạn bè (Bạn cấp 2 - Mutual friends)

### 1.2. Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| BFS Traversal | O(V + E) | V = Số đỉnh (Vertices), E = Số cạnh (Edges) |
| Space (Queue) | O(V) | Lưu trữ các đỉnh ở level hiện tại |

**Khi nào dùng BFS?**
- ✅ Tìm đường đi ngắn nhất trong đồ thị không trọng số (Shortest path)
- ✅ Tìm bạn chung (Mutual friends), Bạn của bạn
- ✅ Web crawler (duyệt các link trên page)

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
// Graph Representation: Adjacency List (Danh sách kề)
class SocialGraph {
  constructor() {
    this.adjacencyList = new Map(); // userId -> Set(friendIds)
  }

  addVertex(userId) {
    if (!this.adjacencyList.has(userId)) {
      this.adjacencyList.set(userId, new Set());
    }
  }

  addEdge(user1, user2) {
    // Undirected graph (Bạn bè 2 chiều)
    this.adjacencyList.get(user1).add(user2);
    this.adjacencyList.get(user2).add(user1);
  }

  // Tìm bạn chung giữa userA và userB - O(V)
  getMutualFriends(userA, userB) {
    const friendsA = this.adjacencyList.get(userA) || new Set();
    const friendsB = this.adjacencyList.get(userB) || new Set();
    const mutual = [];

    // Intersection của 2 Set
    for (const friend of friendsA) {
      if (friendsB.has(friend)) {
        mutual.push(friend);
      }
    }
    return mutual;
  }

  // BFS tìm những người bạn cách N degrees (Ví dụ: Bạn của bạn)
  getFriendsAtDegree(startUser, targetDegree) {
    if (!this.adjacencyList.has(startUser)) return [];
    
    const queue = [[startUser, 0]]; // [userId, degree]
    const visited = new Set([startUser]);
    const result = [];

    while (queue.length > 0) {
      const [current, degree] = queue.shift();

      if (degree === targetDegree) {
        result.push(current);
      }
      
      if (degree < targetDegree) {
        const friends = this.adjacencyList.get(current);
        for (const friend of friends) {
          if (!visited.has(friend)) {
            visited.add(friend);
            queue.push([friend, degree + 1]);
          }
        }
      }
    }
    return result;
  }
}

// === Test ===
const graph = new SocialGraph();
["Alice", "Bob", "Charlie", "David", "Eve"].forEach(u => graph.addVertex(u));

graph.addEdge("Alice", "Bob");
graph.addEdge("Alice", "Charlie");
graph.addEdge("Bob", "David");
graph.addEdge("Charlie", "David");
graph.addEdge("Charlie", "Eve");

// Mutual friends giữa Alice và David
console.log(graph.getMutualFriends("Alice", "David")); // ["Bob", "Charlie"]

// Bạn của bạn của Alice (Degree 2)
console.log(graph.getFriendsAtDegree("Alice", 2)); // ["David", "Eve"]
```

```python [Python]
from collections import defaultdict, deque

class SocialGraph:
    def __init__(self):
        self.adj_list = defaultdict(set)

    def add_edge(self, user1, user2):
        self.adj_list[user1].add(user2)
        self.adj_list[user2].add(user1)

    def get_mutual_friends(self, user1, user2):
        friends1 = self.adj_list[user1]
        friends2 = self.adj_list[user2]
        # O(min(len(friends1), len(friends2)))
        return list(friends1.intersection(friends2))
        
    def get_friends_at_degree(self, start_user, degree):
        queue = deque([(start_user, 0)])
        visited = {start_user}
        result = []
        
        while queue:
            current, d = queue.popleft()
            
            if d == degree:
                result.append(current)
                
            if d < degree:
                for friend in self.adj_list[current]:
                    if friend not in visited:
                        visited.add(friend)
                        queue.append((friend, d + 1))
        return result

# Test
g = SocialGraph()
g.add_edge("Alice", "Bob")
g.add_edge("Alice", "Charlie")
g.add_edge("Bob", "David")
g.add_edge("Charlie", "David")

print(g.get_mutual_friends("Alice", "David")) # ['Bob', 'Charlie']
```

:::

---

## 🏗️ Phần 2: System Design — Social Graph Database

### 2.1. RDBMS (PostgreSQL) vs Graph Database (Neo4j)

**PostgreSQL (Relational):**
```sql
-- Tìm bạn chung giữa user_id = 1 và user_id = 4 (RẤT CHẬM KHI SCALE)
SELECT f1.friend_id 
FROM friendships f1
JOIN friendships f2 ON f1.friend_id = f2.friend_id
WHERE f1.user_id = 1 AND f2.user_id = 4;
```
Khi mạng xã hội lớn, bảng `friendships` có hàng tỷ dòng. Thao tác JOIN bảng tỉ dòng với chính nó sẽ sập DB.

**Neo4j (Graph Database):**
Neo4j lưu trữ dữ liệu dưới dạng Graph thực sự. Cạnh kết nối các Node được lưu sẵn (Index-free adjacency).
```cypher
// Tìm bạn chung trong Neo4j (Cypher query) - Cực nhanh
MATCH (u1:User {id: 1})-[:FRIENDS_WITH]->(mutual:User)<-[:FRIENDS_WITH]-(u2:User {id: 4})
RETURN mutual
```

### 2.2. Architecture

```mermaid
graph TD
    A[Client] -->|GET /users/4/mutual| B[API Gateway]
    B --> C[Graph Service]
    C -->|Check Cache| D[(Redis - Mutual Friends)]
    D -->|Miss| E[(Neo4j / Graph DB)]
    E -->|Graph Traversal| C
    C -->|Cache Result| D
    C -->|Response| A
```

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Find Center of Star Graph (LeetCode #1791 - Easy)
Cho đồ thị hình sao, tìm Node trung tâm.
:::

::: warning 🎯 Bài tập 2: Shortest Path in Unweighted Graph (Medium)
Dùng BFS để tìm số bước ít nhất đi từ User A đến User B. Nếu return 3, nghĩa là A và B cách nhau 3 người.
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Phân biệt được đồ thị có hướng (Directed) và vô hướng (Undirected)
- [ ] Hiểu tại sao dùng Queue cho thuật toán BFS
- [ ] Giải thích được sự khác biệt giữa Relational DB và Graph DB khi truy vấn bạn bè

**Ngày tiếp theo:** [Day 11: Graph + DFS + Friend Suggestions →](/dsa/tuan-2/day-11)
