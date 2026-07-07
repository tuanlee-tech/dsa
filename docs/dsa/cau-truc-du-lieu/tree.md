# Tree (Cây)

> 💡 **Khái niệm**: Cây là một cấu trúc dữ liệu phân cấp (Hierarchical), không tuyến tính. Nó bao gồm các Nút kết nối với nhau, trong đó có 1 nút gốc (Root) và không bao giờ tạo thành chu trình kín.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Giống như cây gia phả của gia đình hoặc Sơ đồ tổ chức công ty. CEO là Root. Dưới CEO là các Trưởng phòng (Children). Dưới Trưởng phòng là Nhân viên (Leaves - Lá).

**Thuật ngữ quan trọng:**
- **Root (Gốc):** Nút trên cùng, không có cha.
- **Node (Nút):** Chứa dữ liệu.
- **Edge (Cạnh):** Đường kết nối 2 Nút (Quan hệ Cha - Con).
- **Leaf (Lá):** Nút dưới cùng, không có con.
- **Height (Chiều cao):** Đường đi dài nhất từ Root xuống Leaf (Quyết định tốc độ của Tree).
- **Depth (Độ sâu):** Vị trí của một Node so với Root.

### Phân loại phổ biến:
- **N-ary Tree:** Cây tổng quát, một Nút có thể có N con. (Ví dụ: Cấu trúc thư mục máy tính, Comment Thread).
- **Binary Tree (Cây nhị phân):** Cây bị giới hạn, một Nút CHỈ CÓ TỐI ĐA 2 con (Left, Right).

---

## 2. Ứng dụng trong ConnectMe & System

- **Comment Thread (Luồng bình luận):** MXH Reddit, Facebook sử dụng N-ary Tree để hiển thị bình luận lồng nhau. (Trả lời của trả lời của trả lời...).
- **DOM Tree (HTML):** Trình duyệt Chrome biến mã HTML thành một DOM Tree để render giao diện.
- **JSON Object:** Cấu trúc của mọi chuỗi JSON đều là dạng Cây.
- **Decision Tree (AI):** Cây quyết định trong Machine Learning.

---

## 3. Code Implementation (N-ary Tree)

Đây là ví dụ áp dụng Tree vào bài toán "Bình luận lồng nhau" cực kỳ thực tế.

::: code-group

```javascript [JavaScript (N-ary Tree)]
class CommentNode {
  constructor(author, text) {
    this.author = author;
    this.text = text;
    this.replies = []; // Chứa danh sách các nút con
  }

  // Thêm 1 bình luận phản hồi
  addReply(replyNode) {
    this.replies.push(replyNode);
  }
}

// Hàm duyệt cây in ra các Comment theo đúng format lồng nhau
// Dùng thuật toán DFS (Depth First Search)
function printComments(node, indent = "") {
  console.log(`${indent}👤 ${node.author}: ${node.text}`);
  
  // Đệ quy duyệt sâu vào các Replies
  for (const child of node.replies) {
    printComments(child, indent + "  ↳ ");
  }
}

// === Mô phỏng bài viết ConnectMe ===
const rootPost = new CommentNode("Tuan", "Code DSA như thế nào cho chuẩn?");

const cmt1 = new CommentNode("Alice", "Bạn nên học System Design luôn!");
const cmt2 = new CommentNode("Bob", "Đúng rồi, học chay mau quên lắm.");
const cmt3 = new CommentNode("Charlie", "Cho mình xin link tài liệu với.");
const cmt4 = new CommentNode("David", "Mua LeetCode Premium đi bạn.");

// Xây dựng cây
rootPost.addReply(cmt1);
cmt1.addReply(cmt2); // Bob rep Alice
cmt1.addReply(cmt3); // Charlie rep Alice
rootPost.addReply(cmt4);

// Render
printComments(rootPost);
/*
Output:
👤 Tuan: Code DSA như thế nào cho chuẩn?
  ↳ 👤 Alice: Bạn nên học System Design luôn!
    ↳ 👤 Bob: Đúng rồi, học chay mau quên lắm.
    ↳ 👤 Charlie: Cho mình xin link tài liệu với.
  ↳ 👤 David: Mua LeetCode Premium đi bạn.
*/
```
:::

## 4. Trọng tâm Phỏng vấn
Tree là chủ đề **YÊU THÍCH NHẤT** của các công ty Big Tech (Google, Meta). 
- 90% bài tập về Tree được giải quyết bằng **Đệ quy (Recursion)**. 
- Hãy chắc chắn bạn thuộc nằm lòng 3 cách duyệt Binary Tree: **Pre-order, In-order, Post-order**.
- Nếu bạn không tự tin về Đệ quy, hãy ôn tập kỹ cơ chế Call Stack, vì Tree và Đệ quy là một đôi bạn không thể tách rời.
