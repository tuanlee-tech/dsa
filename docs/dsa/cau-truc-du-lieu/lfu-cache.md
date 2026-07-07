# LFU Cache (Least Frequently Used)

> 💡 **Khái niệm**: LFU Cache là cấu trúc dữ liệu lai siêu cấp, giải quyết bài toán "Cache Pollution" của LRU. Thay vì đuổi dữ liệu *Lâu Chưa Xài*, nó chọn đuổi dữ liệu *ÍT ĐƯỢC SỬ DỤNG NHẤT* (tính theo số lượt truy cập - Frequency).

*(Nội dung này bổ trợ cho kiến thức System Design ở [Day 18](/dsa/tuan-3/day-18)).*

## 1. Khái niệm cốt lõi

**Vấn đề của LRU (Ít nhất gần đây):** 
Một dữ liệu Rác chỉ cần được vô tình đụng tới 1 lần duy nhất, nó lập tức trở thành "Vip" và đuổi các dữ liệu Hot ra ngoài.

**Giải pháp LFU (Tần suất ít nhất):** 
Mỗi Key trong Cache sẽ có một bộ đếm (Counter). 
- Gọi 1 lần -> Tần suất = 1.
- Gọi 100 lần -> Tần suất = 100.
Khi RAM đầy, LFU sẽ tàn nhẫn chém thằng có Tần suất THẤP NHẤT.

**Nếu có nhiều thằng cùng tần suất thấp nhất (Ví dụ có 5 thằng đều frequency = 1) thì chém thằng nào?**
-> Áp dụng luật **LRU** lên những thằng bằng Frequency: Thằng nào lâu nhất chưa xài trong nhóm Freq=1 sẽ ra đi!

### Khó khăn về mặt Kỹ thuật:
Yêu cầu của LFU: Thao tác `get` và `put` **vẫn phải là O(1)**.
Để làm được điều này, kiến trúc LFU cực kỳ phức tạp (Gấp 3 lần LRU). Bạn cần:
1. **Hash Map 1:** Lưu `Key -> Node` (Để lấy Data nhanh).
2. **Hash Map 2:** Lưu `Frequency -> Doubly Linked List` (Để chứa danh sách các Node có cùng tần suất).
3. **Biến `minFreq`:** Trỏ đến nhóm Tần suất nhỏ nhất hiện tại.

### Big O Analysis

| Thao tác | Độ phức tạp | Cấu trúc bên dưới |
|----------|-------------|-------------------|
| Get(key) | **O(1)** | `keyMap` để tìm Node. Di chuyển Node từ List của Freq sang List của Freq+1 |
| Put(key) | **O(1)** | Thêm vào Map. Nếu đầy -> Lấy List từ `freqMap[minFreq]`, chặt Tail (LRU). |

---

## 2. Ứng dụng trong ConnectMe & System

- LFU phù hợp cho các dữ liệu **ít thay đổi xu hướng** và có độ truy cập ổn định.
- **Static Assets (CDN):** Cache hình ảnh, CSS, JS. Tấm ảnh avatar default được tải hàng triệu lần mỗi ngày (Freq cao) sẽ sống mãi mãi trong RAM.
- **Từ điển / Cấu hình hệ thống:** Bảng cấu hình Category (`Giày dép`, `Quần áo`) được query liên tục sẽ không bao giờ bị đuổi.

*(Lưu ý: Không dùng LFU cho News Feed, vì News Feed thay đổi xu hướng mỗi ngày. 1 bài viết Hot hôm qua có Freq = 1 triệu sẽ nằm chình ình trong Cache mãi mãi, không nhường chỗ cho bài viết Hot hôm nay, dù hôm nay không ai thèm đọc bài hôm qua nữa. Tình trạng này gọi là LFU Stale Cache).*

---

## 3. Code Implementation (Giải thích luồng)

Câu hỏi **LFU Cache (LeetCode #460 - Hard)** là ác mộng phỏng vấn. Bạn hiếm khi phải code hoàn chỉnh nó trừ khi thi Google/Meta. Dưới đây là ý tưởng tổng quan:

```text
// Cấu trúc Node giờ đây có thêm biến `freq`
class Node { key, value, freq=1, prev, next }

class LFUCache(capacity):
    keyMap = {} // key -> Node
    freqMap = {} // freq -> DoublyLinkedList
    minFreq = 0

    get(key):
        nếu không có -> return -1
        
        node = keyMap[key]
        // 1. Tách node khỏi danh sách Freq hiện tại
        freqMap[node.freq].remove(node)
        
        // 2. Tăng Freq lên 1
        node.freq += 1
        
        // 3. Nếu danh sách cũ (ví dụ freq=1) giờ rỗng, 
        // và nó lại chính là minFreq, ta phải tăng minFreq lên
        nếu freqMap[minFreq] bị rỗng:
            minFreq += 1
            
        // 4. Nhét node vào danh sách của Freq mới
        freqMap[node.freq].insert_head(node)
        
        return node.value

    put(key, value):
        nếu key tồn tại -> update value, gọi get() để tăng freq, return
        
        nếu đầy (size == capacity):
            // Lấy List của bọn Cùi Bắp nhất (minFreq)
            evictList = freqMap[minFreq]
            lruNode = evictList.remove_tail() // Chém đuôi (LRU style)
            keyMap.delete(lruNode.key)
            
        // Tạo Node mới. Mới toanh nên freq luôn = 1
        newNode = Node(key, value, freq=1)
        keyMap[key] = newNode
        freqMap[1].insert_head(newNode)
        minFreq = 1 // Chắc chắn minFreq giờ là 1 vì có ma mới
```

## 4. W-TinyLFU (Phiên bản Hoàn hảo)
Vì LFU bị lỗi Stale Cache (Nhớ quá khứ hào quang), LRU bị lỗi Cache Pollution (Lâu lâu bị chọc ngoáy). Các kỹ sư tạo ra cấu trúc **W-TinyLFU**.
Thuật toán này cực kỳ bá đạo, nó kết hợp cả LFU và LRU, dùng Machine Learning và Count-Min Sketch để giảm thiểu RAM. Đây chính là thuật toán đằng sau **Caffeine** - Thư viện Cache nhanh nhất thế giới trên Java hiện tại. (Bạn có thể nhắc đến từ khóa này lúc phỏng vấn System Design để ghi điểm tuyệt đối).
