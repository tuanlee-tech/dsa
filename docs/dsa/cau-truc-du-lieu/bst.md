# Binary Search Tree (BST)

> 💡 **Khái niệm**: Cây Nhị Phân Tìm Kiếm (BST) là một Cây Nhị Phân (Binary Tree) bị áp đặt thêm một LUẬT CHẶT CHẼ: Mọi Node ở nhánh TRÁI phải nhỏ hơn Node hiện tại, mọi Node ở nhánh PHẢI phải lớn hơn Node hiện tại.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
BST chính là sự kết hợp điểm mạnh của 2 cấu trúc khác:
- Nó mượn tốc độ *Thêm/Xóa siêu nhanh* của Linked List.
- Nó mượn tốc độ *Tìm kiếm nhị phân siêu nhanh* (O(log n)) của Sorted Array.

### Đặc điểm của BST:
```
       ( 10 )
      /      \
   ( 5 )    ( 15 )
   /  \     /    \
( 3 ) ( 7 )( 12 ) ( 18 )
```
- Tìm số 12? So sánh với 10 -> Lớn hơn -> Đi sang nhánh Phải (15). So sánh với 15 -> Nhỏ hơn -> Đi sang nhánh Trái (12). Tìm thấy!
- Dữ liệu luôn được "Chia Đôi" ở mỗi bước (Giống hệt thuật toán Binary Search).

### Big O Analysis

| Thao tác | Cây Cân Bằng (Average) | Cây Lệch (Worst Case) |
|----------|------------------------|-----------------------|
| Đọc (Search) | **O(log n)** | O(n) |
| Thêm (Insert) | **O(log n)** | O(n) |
| Xóa (Delete)| **O(log n)** | O(n) |

**Cảnh báo Worst Case (Cây lệch - Unbalanced Tree):**
Nếu bạn insert các số đã sắp xếp `[1, 2, 3, 4, 5]` vào BST. Nó sẽ không chĩa làm 2 nhánh, mà nối đuôi nhau thành một đường thẳng duy nhất lệch sang Phải. Lúc này, BST thoái hóa trở thành một Linked List tồi tệ, tìm kiếm mất `O(n)`.

---

## 2. Ứng dụng trong ConnectMe & System

BST thuần túy ít được sử dụng vì lỗi "Cây lệch" ở trên. Các Database (Postgres, MySQL) dùng một phiên bản cao cấp tự động cân bằng (Self-balancing) gọi là **B-Tree** hoặc **B+Tree** hoặc **Red-Black Tree**.
- **Database Index (Index B-Tree):** Khi bạn gõ `CREATE INDEX` trong SQL để search cho nhanh (Cursor Pagination), Database đang dựng một cây B-Tree.
- **TreeSet / TreeMap:** Các thư viện chuẩn của Java/C++ sử dụng Red-Black Tree để cung cấp cấu trúc Map/Set có khả năng *sắp xếp tăng dần theo Key*.
- **3D Graphics Engine:** Dùng BSP Tree (Bi-partitioning) để quyết định vật thể nào đang che khuất vật thể nào.

---

## 3. Code Implementation

::: code-group

```javascript [JavaScript (Insert & Search)]
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  // Chèn Node - O(log n)
  insert(value) {
    const newNode = new TreeNode(value);
    
    if (this.root === null) {
      this.root = newNode;
      return this;
    }
    
    let current = this.root;
    while (true) {
      if (value === current.value) return undefined; // Không lưu trùng
      
      if (value < current.value) {
        if (current.left === null) {
          current.left = newNode;
          return this;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = newNode;
          return this;
        }
        current = current.right;
      }
    }
  }

  // Tìm kiếm - O(log n)
  find(value) {
    if (this.root === null) return false;
    
    let current = this.root;
    while (current) {
      if (value === current.value) return true; // Đã tìm thấy
      
      if (value < current.value) {
        current = current.left; // Sang trái tìm số nhỏ
      } else {
        current = current.right; // Sang phải tìm số lớn
      }
    }
    return false;
  }
}

const bst = new BinarySearchTree();
bst.insert(10).insert(5).insert(15).insert(3).insert(7);
console.log(bst.find(7)); // true
console.log(bst.find(20)); // false
```
:::

## 4. Kỹ thuật phỏng vấn: In-Order Traversal
Bí kíp sát thủ của BST: Nếu bạn dùng thuật toán duyệt **In-order DFS (Trái -> Gốc -> Phải)** lên một cây BST, bạn sẽ có ngay một mảng **Đã được sắp xếp tăng dần hoàn hảo (Sorted Array)**.
- Rất nhiều bài phỏng vấn LeetCode giải quyết nhanh gọn bằng việc "In-order cái BST đó đi rồi làm gì làm".
