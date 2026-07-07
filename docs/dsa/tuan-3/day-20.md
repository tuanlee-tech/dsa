# Day 20: Consistent Hashing

> 💡 **Pattern tuần này**: *"Thông minh = DSA + Data. Không có thuật toán đúng, dữ liệu chỉ là rác."*

## 🎬 Tình Huống ConnectMe

> *"Hệ thống Cache (Redis) lưu trữ session của 10 triệu User đang quá tải. Chúng ta đang có 3 server Redis (A, B, C). Thuật toán đang chia tải là: `hash(user_id) % 3`. Nhưng khi ConnectMe thêm 1 Server Redis thứ 4 (D) vào, công thức thành `% 4`. Kết quả: Toàn bộ Hash bị lệch, 99% User bị văng ra ngoài đòi đăng nhập lại (Cache Miss tàn khốc). Làm sao thêm bớt Server mà không mất toàn bộ Cache?"*

**Tuần này:** Intelligence | **Ngày:** 20/30 | **Độ khó:** Hard | **Thời gian:** 40 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Consistent Hashing (Băm nhất quán)

### 1.1. Khái niệm cốt lõi

**Vấn đề của Hashing truyền thống (Modulo):**
Khi số lượng server (N) thay đổi, phép toán `key % N` thay đổi với gần như tất cả các key. Điều này yêu cầu phải di chuyển lại (Re-hashing) toàn bộ dữ liệu. Ở quy mô lớn, việc này sẽ làm sập Database phía sau (Thundering Herd Problem).

**Giải pháp: Consistent Hashing (Vòng tròn Băm):**
Analogy: Tưởng tượng các Server (A, B, C) được đặt lên một mặt đồng hồ (vòng tròn). Khi một User cần lưu dữ liệu, họ cũng được băm thành một điểm trên đồng hồ. User sẽ đi bộ theo chiều kim đồng hồ, gặp Server nào đầu tiên thì gửi dữ liệu vào Server đó.

1. Băm Server ID thành một góc (từ $0$ đến $360$ độ). Đặt lên vòng tròn.
2. Băm Key (User ID) thành một góc.
3. Từ góc của Key, đi theo chiều kim đồng hồ để tìm Server gần nhất.

### 1.2. Thêm hoặc Bớt Server

- **Thêm Server D:** Đặt D lên vòng tròn. Chỉ có một lượng nhỏ Data (những Key nằm giữa D và Server đứng trước D) bị chuyển từ Server cũ sang D. Các Key khác **không bị ảnh hưởng**.
- Tương tự khi một Server chết, chỉ Data của Server đó được chuyển sang Server kế tiếp. Các Server còn lại vẫn ổn định.

### 1.3. Code Implementation (Mô phỏng Consistent Hashing)

::: code-group

```javascript [JavaScript]
const crypto = require('crypto');

class ConsistentHashing {
  constructor(replicas = 3) {
    this.replicas = replicas; // Số lượng Virtual Nodes cho mỗi Server để phân bố đều
    this.ring = new Map(); // Hash -> Server
    this.sortedKeys = []; // Mảng chứa các Hash đã sort để Binary Search
  }

  // Hàm Hash đơn giản (Thực tế hay dùng MD5 hoặc SHA-1/MurmurHash)
  _hash(str) {
    return crypto.createHash('md5').update(str).digest('hex');
  }

  // Thêm một Server vào Ring
  addNode(node) {
    for (let i = 0; i < this.replicas; i++) {
      const virtualNodeName = `${node}#${i}`;
      const hash = this._hash(virtualNodeName);
      this.ring.set(hash, node);
      this.sortedKeys.push(hash);
    }
    this.sortedKeys.sort(); // Sắp xếp để Binary Search
  }

  // Xóa một Server khỏi Ring
  removeNode(node) {
    for (let i = 0; i < this.replicas; i++) {
      const virtualNodeName = `${node}#${i}`;
      const hash = this._hash(virtualNodeName);
      this.ring.delete(hash);
      this.sortedKeys = this.sortedKeys.filter(k => k !== hash);
    }
  }

  // Tìm Server lưu trữ Key
  getNode(key) {
    if (this.ring.size === 0) return null;

    const hash = this._hash(key);

    // Dùng Binary Search để tìm Server có Hash >= hash của Key
    let left = 0;
    let right = this.sortedKeys.length - 1;
    let targetIdx = 0;

    while (left <= right) {
      let mid = Math.floor((left + right) / 2);
      if (this.sortedKeys[mid] >= hash) {
        targetIdx = mid;
        right = mid - 1; // Cố gắng tìm số nhỏ hơn thỏa mãn
      } else {
        left = mid + 1;
      }
    }

    // Nếu hash của key lớn hơn Hash lớn nhất trên vòng tròn, quay lại Server đầu tiên (Vòng tròn)
    if (hash > this.sortedKeys[this.sortedKeys.length - 1]) {
      targetIdx = 0;
    }

    const serverHash = this.sortedKeys[targetIdx];
    return this.ring.get(serverHash);
  }
}

// === Test ===
const ch = new ConsistentHashing(3); // 3 Virtual Nodes/Server
ch.addNode("Redis-A");
ch.addNode("Redis-B");
ch.addNode("Redis-C");

console.log(`User1 lưu tại: ${ch.getNode("user_1")}`); // VD: Redis-B
console.log(`User2 lưu tại: ${ch.getNode("user_2")}`); // VD: Redis-C

console.log("--- Thêm Server D ---");
ch.addNode("Redis-D");
// Vị trí của user_1 đa số sẽ không đổi!
console.log(`User1 lưu tại: ${ch.getNode("user_1")}`); 
```
:::

---

## 🏗️ Phần 2: System Design — Database Sharding & Caching

### 2.1. Virtual Nodes (Nút ảo)
Trong thực tế, nếu chỉ chia vòng tròn cho 3 Servers, khoảng cách giữa các Server có thể rất xa nhau. Dẫn đến tình trạng 1 Server ôm 80% Data, 2 Server kia rảnh rỗi (Data Skew).
**Giải pháp:** Mỗi Server thật sẽ tạo ra 100 hoặc 1000 Server "Ảo" (Virtual Nodes) rải đều trên vòng tròn. Phân phối sẽ cực kỳ đồng đều. (Trong code trên, biến `replicas` chính là Virtual Nodes).

### 2.2. Ứng dụng thực tế
Consistent Hashing được sử dụng ở mọi hệ thống phân tán quy mô lớn:
- **Redis Cluster:** Chia nhỏ Data ra hàng trăm Node.
- **Cassandra / DynamoDB:** Kiến trúc Ring, dùng Consistent Hashing để biết Data nằm ở Node nào.
- **CDN (Content Delivery Network):** Biết Request hình ảnh nào sẽ trỏ về Edge Server nào.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Câu hỏi Thiết kế (Interview)
Khi Data Skew xảy ra (1 Server phải nhận quá nhiều traffic - Ví dụ Justin Bieber đăng bài), Consistent Hashing không giải quyết được. Bạn làm cách nào để giảm tải cho Server đó?
*(Hint: Local Cache ở Application Layer hoặc Thêm Salt vào Key).*
:::

::: warning 🎯 Bài tập: Binary Search O(log N)
Trong code JS bên trên, hàm `getNode` sử dụng Binary Search thay vì vòng lặp for. Hãy giải thích tại sao bước này quan trọng khi số lượng Virtual Nodes lên tới hàng ngàn.
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Hiểu lý do tại sao `hash(key) % N` bị phế bỏ khi quy mô lớn
- [ ] Giải thích được nguyên lý "Vòng tròn" và đi "Theo chiều kim đồng hồ"
- [ ] Hiểu ý nghĩa của Virtual Nodes trong việc cân bằng tải (Load Balancing)

**Ngày tiếp theo:** [Day 21: Review Tuần 3 + Build Components →](/dsa/tuan-3/day-21)
