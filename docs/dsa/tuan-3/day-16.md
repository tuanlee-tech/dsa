# Day 16: Inverted Index + Full-text Search

> 💡 **Pattern tuần này**: *"Thông minh = DSA + Data. Không có thuật toán đúng, dữ liệu chỉ là rác."*

## 🎬 Tình Huống ConnectMe

> *"User nhập từ khóa 'món ngon hà nội' vào ô tìm kiếm. Nếu dùng SQL `LIKE '%món ngon hà nội%'`, database phải quét (Full Table Scan) hàng tỷ bài viết. Quá trình này mất vài phút. Làm sao Google có thể tìm kiếm trong mili-giây?"*

**Tuần này:** Intelligence | **Ngày:** 16/30 | **Độ khó:** Medium | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Inverted Index (Chỉ mục đảo ngược)

### 1.1. Khái niệm cốt lõi

**Analogy:** Mục lục (Index) ở cuối quyển sách giáo khoa. Thay vì lật từng trang (Full Table Scan) để xem chữ "Photosynthesis" nằm ở đâu, bạn mở trang cuối, tìm chữ "Photosynthesis" và nó ghi rõ: "Trang 42, 85, 102".

**Inverted Index:**
- Forward Index: Document ID → Nội dung (Bài 1: "I love coding")
- **Inverted Index:** Từ khóa (Word) → Danh sách Document IDs chứa từ đó (coding: [Bài 1, Bài 5])

### 1.2. Cách xây dựng Inverted Index

**Bài 1:** "Apple is looking at buying U.K. startup"
**Bài 2:** "Apple buying cars"

**Bước 1: Tokenization & Text Processing**
- Lowercase: "apple is looking at buying u.k. startup"
- Bỏ Stop words (từ vô nghĩa): "is", "at"
- Stemming (đưa về từ gốc): "buying" → "buy", "cars" → "car"

**Bước 2: Build Index (Dùng Hash Map)**
```json
{
  "apple":  [1, 2],
  "look":   [1],
  "buy":    [1, 2],
  "uk":     [1],
  "startup":[1],
  "car":    [2]
}
```

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
class InvertedIndex {
  constructor() {
    this.index = new Map(); // word -> Set of Doc IDs
  }

  // Tokenize & Normalize
  tokenize(text) {
    const stopWords = new Set(["is", "at", "the", "a", "an", "and"]);
    return text.toLowerCase()
               .replace(/[^\w\s]/g, "") // Xóa punctuation
               .split(/\s+/)
               .filter(word => word && !stopWords.has(word));
  }

  // Đưa Document vào Index
  addDocument(docId, text) {
    const tokens = this.tokenize(text);
    for (const token of tokens) {
      if (!this.index.has(token)) {
        this.index.set(token, new Set());
      }
      this.index.get(token).add(docId);
    }
  }

  // Tìm kiếm (Boolean OR / AND)
  search(query, mode = "OR") {
    const tokens = this.tokenize(query);
    if (tokens.length === 0) return [];

    let resultSets = tokens.map(token => this.index.get(token) || new Set());

    if (mode === "OR") {
      // Hợp (Union) của các Sets
      const unionSet = new Set();
      resultSets.forEach(set => set.forEach(id => unionSet.add(id)));
      return Array.from(unionSet);
    } 
    
    if (mode === "AND") {
      // Giao (Intersection) của các Sets
      let intersection = new Set(resultSets[0]);
      for (let i = 1; i < resultSets.length; i++) {
        intersection = new Set([...intersection].filter(x => resultSets[i].has(x)));
      }
      return Array.from(intersection);
    }
  }
}

// === Test ===
const searchEngine = new InvertedIndex();
searchEngine.addDocument(1, "Apple is looking at buying U.K. startup");
searchEngine.addDocument(2, "Apple buying electric cars");
searchEngine.addDocument(3, "Tesla makes electric cars");

// Tìm "apple cars" (Mặc định OR: bài nào có apple HOẶC cars)
console.log(searchEngine.search("apple cars", "OR")); // [1, 2, 3]

// Tìm "apple cars" (AND: bài nào bắt buộc có CẢ apple VÀ cars)
console.log(searchEngine.search("apple cars", "AND")); // [2]
```
:::

---

## 🏗️ Phần 2: System Design — Elasticsearch (Full-text Search)

Trong thực tế, bạn không tự viết Search Engine bằng Node.js. Bạn dùng **Elasticsearch (ES)** hoặc **Solr** — các Database chuyên dụng cho Full-text Search, được build bên dưới bằng cấu trúc Inverted Index (Sử dụng Apache Lucene).

### 2.1. TF-IDF & Ranking (Tính điểm liên quan)
Tìm ra bài viết mới chỉ là bước 1. Bước 2 là **Sắp xếp (Ranking)** bài nào liên quan nhất lên đầu.
Thuật toán phổ biến nhất là **TF-IDF (Term Frequency - Inverse Document Frequency)**:
- **TF (Tần suất xuất hiện):** Từ "apple" xuất hiện 10 lần trong bài → Bài này RẤT nói về apple.
- **IDF (Độ hiếm):** Từ "the" xuất hiện ở mọi bài → Chẳng có ý nghĩa gì. Từ "kubernetes" rất hiếm → Ai search chữ này thì bài đó điểm cực cao.

### 2.2. Architecture: Đồng bộ DB và Elasticsearch

Database chính (PostgreSQL) là Single Source of Truth. Elasticsearch chỉ dùng để Search. Làm sao để đồng bộ 2 bên?

```mermaid
graph TD
    A[PostgreSQL] -->|CDC (Change Data Capture) via Debezium| B[Kafka / Message Queue]
    B -->|Consume| C[Elasticsearch Worker]
    C -->|Update Index| D[(Elasticsearch)]
    
    E[Client] -->|Search Query| F[Search API]
    F -->|Query| D
    D -->|Return IDs| F
    F -->|Optional: Fetch Metadata| A
```

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Câu hỏi Thiết kế
Nếu Inverted Index quá lớn (chứa toàn bộ Wikipedia), bạn sẽ sharding (chia nhỏ) Inverted Index này trên nhiều server như thế nào? Theo Document ID hay theo Từ khóa (Term)?
:::

::: warning 🎯 Bài tập 1: Intersection of Two Arrays (LeetCode #349 - Easy)
Cốt lõi của phép toán AND trong Search Engine chính là tìm Intersection của 2 mảng. Hãy làm bài này với O(N) time complexity.
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Giải thích được Forward Index vs Inverted Index
- [ ] Hiểu tầm quan trọng của Tokenization, Stemming, Stop words
- [ ] Biết TF-IDF là gì và tại sao nó dùng để Rank kết quả tìm kiếm
- [ ] Hiểu kiến trúc cơ bản để tích hợp Elasticsearch vào App

**Ngày tiếp theo:** [Day 17: PageRank + Personalized Feed →](/dsa/tuan-3/day-17)
