# LRU Cache (Least Recently Used)

> 💡 **Khái niệm**: LRU Cache không phải là một cấu trúc dữ liệu cơ sở. Nó là một **cấu trúc dữ liệu lai (Hybrid)** kết hợp giữa Hash Map và Doubly Linked List, sinh ra để giải quyết bài toán: Làm sao tối ưu hóa dung lượng bộ nhớ Cache bằng cách đuổi những dữ liệu đã "Lâu rồi không xài" ra ngoài?

*(Nội dung này hệ thống hóa lại kiến thức ứng dụng trong [Tuần 3 - Intelligence](/dsa/tuan-3/day-18)).*

## 1. Khái niệm cốt lõi

**Bài toán:**
Bộ nhớ RAM (Cache) rất đắt đỏ, bạn chỉ có 1GB. Bạn không thể lưu toàn bộ dữ liệu 100GB từ Database lên RAM. Bạn phải giới hạn Cache chỉ chứa được N phần tử (Ví dụ: Capacity = 100).
Khi có thêm phần tử thứ 101, bắt buộc phải XÓA 1 phần tử cũ để lấy chỗ. Bạn sẽ xóa ai?

**Quy tắc LRU (Least Recently Used):** Đuổi cái nào **Lâu Nhất Chưa Được Truy Cập** (Ít sử dụng gần đây nhất).

### Cơ chế hoạt động:
- Cần **O(1) cho hàm Đọc `get(key)`**: Bắt buộc phải dùng **Hash Map**.
- Cần **O(1) cho hàm Ghi `put(key, value)`** và tự động xóa thằng cũ nhất: Hash Map không có khái niệm "Cũ/Mới", mảng Array thì thao tác xóa dời ô tốn O(N). Giải pháp là dùng **Doubly Linked List (Danh sách liên kết đôi)**.
  - Vị trí `Head` (Đầu): Trở thành chỗ ngồi của Data MỚI NHẤT (Vừa thêm, hoặc vừa được đọc lại).
  - Vị trí `Tail` (Đuôi): Chứa Data CŨ NHẤT. Nếu đầy thì cắt đuôi!

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Get(key) | **O(1)** | Tra bằng Hash Map. Sau đó cắt Node trong Linked List đưa lên Head. |
| Put(key) | **O(1)** | Thêm vào Hash Map. Chèn Node lên Head. Nếu đầy, chém Tail. |

---

## 2. Ứng dụng trong Thực Tế & ConnectMe

- **Redis Cache Policy:** Redis sử dụng LRU làm một trong những thuật toán cốt lõi (`allkeys-lru`) để dọn RAM khi bộ nhớ đầy.
- **Trình duyệt Web:** Quản lý số lượng Tab hoặc bộ nhớ đệm hình ảnh. Tấm ảnh nào lâu rồi không hiển thị sẽ bị xóa khỏi RAM trình duyệt để nhường chỗ cho ảnh mới.
- **Hệ điều hành:** Quản lý Page Replacement trong Virtual Memory.

---

## 3. Code Implementation

Đây là một trong những câu hỏi phỏng vấn **Khó và Kinh điển nhất (LeetCode #146 - Medium)**. Nếu bạn viết được LRU Cache mượt mà trong vòng 30 phút, bạn chứng tỏ khả năng thao tác Con trỏ (Pointers) và Object References thượng thừa.

*(Để xem code hoàn chỉnh chi tiết với Dummy Head/Tail chống Null, xem tại [Day 18](/dsa/tuan-3/day-18)).*

**Tóm tắt Logic cốt lõi (Pseudo Code):**
```text
class LRUCache(capacity):
    map = {}
    list = DoublyLinkedList()

    get(key):
        nếu key không tồn tại trong map -> return -1
        
        node = map[key]
        list.remove(node)         # Xóa nó khỏi vị trí hiện tại
        list.insert_head(node)    # Đưa nó lên đầu vì vừa được xài
        
        return node.value

    put(key, value):
        nếu key ĐÃ tồn tại:
            cập nhật value mới
            list.remove(node)
            list.insert_head(node)
        nếu CHƯA tồn tại:
            tạo node mới
            map[key] = node
            list.insert_head(node)
            
            # Check đầy
            nếu map.size > capacity:
                lru_node = list.remove_tail() # Chém đuôi (Cũ nhất)
                map.delete(lru_node.key)
```

## 4. Nhược điểm của LRU (Và sự ra đời của LFU)
LRU không hoàn hảo. Có một lỗi tên là **"Cache Pollution" (Ô nhiễm Cache)**.
- Giả sử hệ thống đang yên bình chạy LRU. Đột nhiên 1 user VIP hoặc Batch Job chạy ngang qua, nó query một loạt 10,000 bài viết CŨ MỀM từ năm 2010.
- Theo luật LRU, 10,000 bài viết này vừa được "Access", chúng lập tức leo lên vị trí MỚI NHẤT (Head). 
- Toàn bộ bài viết Hot Trending của ngày hôm nay bị trôi về Tail và... bị xóa (Evicted).
- 1 phút sau Batch Job kết thúc, không ai thèm đọc lại 10,000 bài năm 2010 kia nữa. Nhưng chúng đang chiếm toàn bộ Cache!

Đó là lý do **LFU Cache (Least Frequently Used)** ra đời ở chương tiếp theo.
