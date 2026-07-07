# Day 17: PageRank + Personalized Feed

> 💡 **Pattern tuần này**: *"Thông minh = DSA + Data. Không có thuật toán đúng, dữ liệu chỉ là rác."*

## 🎬 Tình Huống ConnectMe

> *"Search Engine đã chạy nhanh, nhưng kết quả trả về không được cá nhân hóa. Hai người search cùng một chữ nhưng lại muốn thấy kết quả khác nhau (Personalized). Hơn nữa, làm sao để biết bài viết nào là 'Uy tín' để xếp lên đầu (giống cách Google xếp hạng Web)? Cần một thuật toán đánh giá độ quan trọng của các Nodes trong đồ thị!"*

**Tuần này:** Intelligence | **Ngày:** 17/30 | **Độ khó:** Hard | **Thời gian:** 40 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — PageRank Algorithm

### 1.1. Khái niệm cốt lõi

**PageRank** là thuật toán đưa Google lên làm trùm thế giới. Nó đánh giá độ quan trọng (Rank) của một đỉnh (Page/User) trong đồ thị có hướng (Directed Graph).

**Analogy:** Bầu cử lớp trưởng. 
- Nếu 1 bạn bình thường bầu cho bạn, bạn được 1 điểm.
- Nếu Thầy Hiệu Trưởng (người có độ uy tín cực cao) bầu cho bạn, phiếu của thầy đáng giá 100 điểm.
→ *Độ uy tín của bạn = Tổng độ uy tín của những người vote (link) tới bạn, chia cho số vote họ đã bỏ ra.*

**Trong Mạng xã hội:** 
- A follow B có nghĩa là A "vote" uy tín cho B.
- Bài viết được KOL (người có PageRank cao) share/like sẽ có trọng số cao hơn bài được user clone like.

### 1.2. Công thức PageRank (Đơn giản hóa)

```text
PR(A) = (1 - d) + d * ( PR(T1)/C(T1) + ... + PR(Tn)/C(Tn) )
```
- **PR(A):** PageRank của trang A.
- **T1...Tn:** Các trang trỏ link tới A.
- **C(T):** Số lượng link trỏ ra ngoài từ trang T. (Nếu T có Rank cao nhưng trỏ cho 1000 người, giá trị chia đều bị loãng).
- **d (Damping factor):** Thường là 0.85 (Xác suất một người click ngẫu nhiên sẽ dừng lại).

---

## 🏗️ Phần 2: System Design — Personalized Feed (AI/ML Pipeline)

PageRank là thuật toán cổ điển. Các MXH hiện đại (TikTok, Facebook) dùng Machine Learning (Deep Learning) để sinh ra **Personalized Feed (Bản tin cá nhân hóa)**. 

### 2.1. Recommendation Pipeline Kiến Trúc

Để tạo ra Feed gây nghiện như TikTok, hệ thống đi qua 3 bước (Funnel):

```mermaid
graph TD
    A[Hàng Tỷ Bài Viết] -->|1. Candidate Generation| B[Vài nghìn bài]
    B -->|2. Scoring / Ranking| C[Vài trăm bài]
    C -->|3. Re-ranking / Filtering| D[Top 20 bài cho User]
```

#### Bước 1: Candidate Generation (Tạo ứng viên)
Từ 1 tỷ bài viết, lọc ra 1000 bài có khả năng user thích nhất (Phải cực nhanh).
- Lấy bài từ những người user Follow.
- Dùng **Collaborative Filtering:** "Những người giống bạn thích bài A, chắc bạn cũng thích bài A". (Dùng Ma trận hoặc Graph BFS).

#### Bước 2: Scoring / Ranking (Chấm điểm - Deep Learning)
Đưa 1000 bài qua AI Model. Model sẽ dự đoán xác suất (Probability):
- P(Like) = 0.8
- P(Comment) = 0.4
- P(Watch Time > 5s) = 0.9

Tính tổng điểm: `Score = (W1 * P_Like) + (W2 * P_Comment) + (W3 * P_WatchTime)`

#### Bước 3: Re-ranking (Sắp xếp lại & Lọc)
- Trộn lẫn nội dung (Không để 10 bài cùng 1 tác giả dính liền nhau).
- Lọc Spam/Ads/Nội dung đã xem (Dùng Bloom Filter).

### 2.2. Vector Embeddings (Tìm kiếm ngữ nghĩa)

Làm sao máy tính hiểu "Chó" và "Mèo" có liên quan, còn "Chó" và "Cái Bàn" thì không?
Máy tính biến mỗi bài viết/user thành một **Vector** (Một mảng số thực).
Ví dụ: `[0.5, -0.2, 0.8, ...]`.

Khi user search, ta cũng biến query thành Vector. Sau đó dùng toán học (Cosine Similarity) để tìm Vector gần nhất trong không gian N-chiều. (Cơ sở của Vector Databases như Pinecone, Milvus).

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Câu hỏi thiết kế: Trọng số (Weights)
Trong công thức `Score = (W1 * Like) + (W2 * Comment) + (W3 * Share)`. Theo bạn, W1, W2, W3 cái nào nên cao nhất để tăng tương tác mạng xã hội? Tại sao?
:::

::: warning 🎯 Bài tập: Triển khai Collaborative Filtering cơ bản
*Tư duy (Không cần code):* User A thích bài [1, 2, 3]. User B thích bài [2, 3, 4]. 
Hãy đề xuất thuật toán đơn giản để hệ thống gợi ý bài [4] cho User A, và bài [1] cho User B. (Hint: Jaccard Similarity / Giao của 2 mảng).
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Hiểu nguyên lý cốt lõi của PageRank (Voting uy tín)
- [ ] Biết 3 bước cơ bản của Recommendation Pipeline (Candidate Gen -> Scoring -> Re-rank)
- [ ] Hiểu khái niệm Vector Embeddings để tìm kiếm ngữ nghĩa thay vì keyword exact match

**Ngày tiếp theo:** [Day 18: LRU/LFU Cache →](/dsa/tuan-3/day-18)
