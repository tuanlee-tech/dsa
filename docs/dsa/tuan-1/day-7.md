# Day 7: Review Tuần 1 + Mini Project

> 💡 **Pattern tuần này**: *"Mọi thứ đều bắt đầu từ cấu trúc dữ liệu đúng — chọn sai cấu trúc = chọn sai nền móng nhà."*

## 🎬 Tình Huống ConnectMe: Milestone 1

> *"Chúc mừng! Team đã vượt qua tuần đầu sóng gió. ConnectMe có thể đăng ký (Hash Map), load feed siêu mượt (Sorting + Cursor), bình luận rôm rả (Tree), search bạn bè chớp mắt (Trie), có undo lỡ tay xóa bài (Stack), và gửi ngàn thông báo không sập (Queue). Giờ là lúc ghép mọi thứ lại!"*

**Tuần này:** Foundation | **Ngày:** 7/30 | **Độ khó:** Medium | **Thời gian:** 120 phút thực hành

---

## 🧠 Phần 1: Tổng Ôn DSA Tuần 1

Hãy tự kiểm tra lại các cấu trúc dữ liệu:

1. **Hash Map / Set:** Tra cứu O(1) bằng Key. Dùng cho Cache, Duplicate Check, Session.
2. **Array / Quick Sort:** Dữ liệu liên tiếp, Sort trung bình O(n log n). Dùng cho Timeline.
3. **Tree (N-ary):** Dữ liệu phân cấp cha-con. Dùng cho Nested Comments.
4. **Trie:** Cây tiền tố, Insert/Search O(m). Dùng cho Autocomplete, Prefix search.
5. **Stack:** LIFO (Vào sau ra trước). Dùng cho Undo/Redo.
6. **Queue:** FIFO (Vào trước ra trước). Dùng cho Task Scheduling, Notifications.

---

## 🏗️ Phần 2: Mini Project — ConnectMe Core Engine

Hôm nay bạn không học lý thuyết mới, mà sẽ tự code một `CoreEngine` class kết hợp mọi thứ.

### Starter Code (Incomplete)

::: code-group

```javascript [JavaScript]
class ConnectMeEngine {
  constructor() {
    // TODO Day 1: Dùng Map lưu user, Set lưu email
    this.users = new Map();
    this.emails = new Set();
    
    // TODO Day 2: Dùng Array lưu bài viết
    this.posts = [];
    
    // TODO Day 4: Dùng Trie cho user search
    this.userTrie = new AutocompleteTrie(); // Giả sử class đã có
    
    // TODO Day 5: Dùng Stack cho undo action
    this.undoStack = [];
    
    // TODO Day 6: Dùng Queue cho thông báo
    this.notificationQueue = [];
  }

  // 1. Đăng ký (Day 1 + Day 4)
  registerUser(username, email) {
    // - Check email tồn tại (Set)
    // - Lưu user (Map)
    // - Insert vào Trie để search
  }

  // 2. Tạo bài viết & Feed (Day 2 + Day 6)
  createPost(userId, content) {
    // - Push vào Array
    // - Gửi Notification (Queue) tới followers
    // - Lưu hành động vào Stack (Undo)
  }

  // 3. Xóa bài viết (Day 5)
  deletePost(postId) {
    // - Soft delete bài viết
    // - Push "DELETE" action vào undo stack
  }

  // 4. Undo (Day 5)
  undoLastAction() {
    // - Pop từ Stack, phục hồi data
  }
}
```

:::

### Hướng Dẫn Giải Quyết (Common Pitfalls)

1. **Đồng bộ dữ liệu (Data Sync):** Khi xóa một User, nhớ xóa cả ở Map, Set và xóa các bài viết của họ. Dữ liệu phân tán ở nhiều Data Structure đòi hỏi bạn phải update tất cả.
2. **Giới hạn Memory:** Undo Stack không được to vô hạn. Nhớ giới hạn kích thước (ví dụ 50). Queue cũng cần có cơ chế dọn dẹp phần tử cũ nếu implement bằng Array trỏ Head index.

---

## 🔗 Phần 3: Trắc nghiệm System Design

Bạn sẽ thiết kế thế nào nếu:
1. **Dữ liệu to không vừa RAM 1 máy?** → Chuyển Hash Map thành Redis, Queue thành RabbitMQ/Kafka.
2. **User search quá nhiều?** → Thêm Redis Cache trước Trie.
3. **Comment tree quá sâu?** → Giới hạn depth (Max 5 level), hoặc gộp các level sâu thành dạng phẳng.

## 🎉 Chúc Mừng Bạn Đã Hoàn Thành Tuần 1!

Tuần tới chúng ta sẽ bước sang chủ đề quan trọng không kém: **SCALE - Mở Rộng Hệ Thống**.
Chuẩn bị tinh thần cho Binary Search, Heap, và Graph (Đồ thị)!

**Ngày tiếp theo:** [Day 8: Binary Search + Pagination →](/dsa/tuan-2/day-8)
