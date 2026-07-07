# Day 30: Final Project - Tốt Nghiệp DSA Mastery! 🎉

> 💡 **Pattern cuối cùng**: *"Thuật toán không phải là để qua vòng phỏng vấn, mà là để bạn nhìn thấy kiến trúc ẩn giấu dưới sự hỗn loạn của thế giới."*

## 🎬 Tình Huống ConnectMe: Go Live!

> *"Series A thành công rực rỡ! ConnectMe được định giá 10 triệu USD. CEO nhấn nút Go Live (Deploy) hệ thống lên AWS. Là người kỹ sư đặt nền móng kiến trúc DSA từ những ngày đầu, bạn đứng nhìn màn hình Monitoring với các biểu đồ Traffic tăng vọt. Mọi thứ vận hành trơn tru nhờ nền móng kiến trúc vững chắc. Bạn mỉm cười và chuẩn bị cho một hành trình mới."*

**Tuần này:** Resilience | **Ngày:** 30/30 | **Độ khó:** Trái tim | **Thời gian:** Nhìn lại 30 ngày qua

---

## 🏆 Phần 1: Bạn đã thay đổi thế nào sau 30 ngày?

Vào Ngày 1, khi nghe tới "DSA", bạn nghĩ đến:
- *Những đoạn code C++ đáng sợ.*
- *Bài tập LeetCode khô khan học vẹt để phỏng vấn.*
- *Mớ lý thuyết hàn lâm không bao giờ xài lúc đi làm thực tế.*

Nhưng hôm nay ở Ngày 30, bạn nhìn mọi thứ qua **Lăng Kính Kiến Trúc Sư**:
- Nhìn ô Search, bạn thấy **Trie** và **Inverted Index**.
- Nhìn nút Undo, bạn thấy **Stack**.
- Nhìn thông báo nổi lên, bạn thấy **Queue** và **Pub/Sub**.
- Nhìn nút Gợi ý kết bạn, bạn thấy những ngóc ngách của **DFS**.
- Nhìn màn hình "Too many requests", bạn hiểu **Sliding Window** đang vận hành.

Bạn không còn sợ Hệ thống Lớn (Scale). Vì bạn biết Scale đơn giản là: **Chia nhỏ vấn đề, và chọn đúng Cấu Trúc Dữ Liệu để lưu trữ nó.**

---

## 🏗️ Phần 2: Đồ Án Tốt Nghiệp (Tự Học)

Khóa học này cung cấp khung sườn (Framework). Giờ là lúc bạn phải tự mình xây dựng nó thành Code chạy được (Hands-on). 

**Yêu cầu Final Project:** Build một API Clone mạng xã hội siêu nhỏ (Mini Twitter/ConnectMe).

**Công nghệ tự chọn:** Node.js (Express/NestJS) hoặc Python (FastAPI/Django) hoặc Go, Java.

**Yêu cầu bắt buộc (Có áp dụng DSA & System Design):**
1. **API Tạo User & Authentication:** Dùng JWT (Bảo vệ bằng Rate Limiting - Token Bucket).
2. **API Post Bài & Follow:** User A có thể follow User B và đăng bài.
3. **Feed Generation (Khó nhất):** API `GET /feed`. Áp dụng **Merge K Sorted Lists** trên Node.js hoặc **Redis Pub/Sub** để build Feed. Phải sử dụng **Cursor Pagination** (không dùng OFFSET).
4. **Caching:** Lưu cache bài viết Hot vào Redis (Cấu hình LRU Policy).
5. **Gợi ý:** API `GET /suggestions`. Viết một hàm SQL hoặc Cypher (Neo4j) hoặc Code Application để tìm ra "Mutual Friends".

*(Nếu bạn hoàn thành đồ án này và đẩy lên GitHub, nó sẽ là một điểm nhấn cực mạnh trong CV của bạn so với các CRUD App thông thường).*

---

## 🚀 Phần 3: Roadmap "Sau Tốt Nghiệp"

Hành trình kỹ sư không dừng lại ở đây. Để lên Level Senior / Staff Engineer, bạn cần:

### 1. Master LeetCode (Nếu bạn muốn vào Big Tech / FAANG)
- Khóa này tập trung vào tính Ứng Dụng. Để pass phỏng vấn thuật toán khắc nghiệt, bạn cần luyện kỹ thuật code (Coding muscles).
- Luyện theo Pattern: *Two Pointers, Sliding Window, Fast & Slow Pointers, Merge Intervals, Cyclic Sort...* (Tham khảo danh sách Blind 75 hoặc Grokking the Coding Interview).

### 2. Deep Dive vào Distributed Systems
- Đọc quyển sách kinh thánh: **"Designing Data-Intensive Applications"** (Martin Kleppmann). Khóa học này mượn rất nhiều ý tưởng từ quyển sách đó, nhưng sách sẽ đi sâu hơn gấp 10 lần.
- Đọc **"System Design Interview"** (Alex Xu) Vol 1 & 2.

### 3. Đọc Source Code của các DB / Framework
- Tại sao Redis nhanh? Mở mã nguồn C của Redis xem cách họ viết LRU Cache và Hash Map.
- Tại sao PostgreSQL B-Tree lại hiệu quả?

---

## 💌 Lời Cảm Ơn Tác Giả

Chúc mừng bạn đã hoàn thành khóa học **"DSA Mastery & System Design: Câu chuyện ConnectMe"**. 
Hy vọng cách tiếp cận thông qua Story-telling và các bài toán thực tế đã giúp những kiến thức khô khan này trở nên sống động và có ý nghĩa hơn với con đường kỹ sư phần mềm của bạn.

> *"Stay hungry, stay foolish. And always pick the right Data Structure!"*

**Hoàn thành ngày:** Hôm nay.
**Trạng thái:** Tự hào.

*(Quay lại [Trang chủ](/dsa/index.md) để tra cứu bất cứ lúc nào!)*
