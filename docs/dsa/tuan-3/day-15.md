# Day 15: KMP + Spam Filter

> 💡 **Pattern tuần này**: *"Thông minh = DSA + Data. Không có thuật toán đúng, dữ liệu chỉ là rác."*

## 🎬 Tình Huống ConnectMe

> *"Vừa mở chat là spammer lộng hành! Bọn chúng rải link lừa đảo và tin nhắn spam khắp nơi. PM yêu cầu: 'Lọc ngay các từ khóa nhạy cảm và link spam trước khi tin nhắn được gửi đi'. Nhưng duyệt từng chữ trong tin nhắn (String Matching) bằng cách ngây thơ (Brute Force) đang làm chậm server Chat. Cần thuật toán tìm kiếm chuỗi siêu tốc!"*

**Tuần này:** Intelligence | **Ngày:** 15/30 | **Độ khó:** Hard | **Thời gian:** 40 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — KMP Algorithm (String Matching)

### 1.1. Khái niệm cốt lõi

**Bài toán:** Tìm vị trí xuất hiện của chuỗi `Pattern` (từ khóa spam) bên trong chuỗi `Text` (nội dung tin nhắn).

**Cách ngây thơ (Brute Force):** Thử khớp `Pattern` tại từng vị trí của `Text`. Nếu sai một chữ, nhích lên 1 bước và thử lại từ đầu. Chậm! (O(M * N)).

**Thuật toán KMP (Knuth-Morris-Pratt):**
Analogy: Khi bạn gõ mật khẩu sai ở ký tự cuối cùng, bạn không xóa hết đi gõ lại từ đầu, bạn chỉ xóa ký tự cuối và gõ tiếp.
KMP dùng một mảng phụ **LPS (Longest Prefix Suffix)** để "nhớ" những gì đã khớp. Khi bị sai (mismatch), nó biết chính xác cần lùi lại bao nhiêu bước mà không phải bắt đầu lại từ số 0.

### 1.2. Big O Analysis

| Thuật toán | Build LPS | Search | Tổng thời gian | Space |
|------------|-----------|--------|----------------|-------|
| Brute Force| O(1) | O(M * N) | O(M * N) | O(1) |
| KMP | O(M) | O(N) | O(N + M) | O(M) |

*M: Độ dài từ khóa (Pattern), N: Độ dài tin nhắn (Text).*

**Khi nào dùng KMP?**
- ✅ Tìm kiếm từ khóa chính xác trong đoạn văn bản dài
- ✅ Lọc từ cấm (Profanity filter), Spam detection
- ✅ Phân tích chuỗi DNA

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
// KMP Algorithm - O(N + M)

function buildLPS(pattern) {
  const lps = new Array(pattern.length).fill(0);
  let length = 0; // Length of the previous longest prefix suffix
  let i = 1;
  
  while (i < pattern.length) {
    if (pattern[i] === pattern[length]) {
      length++;
      lps[i] = length;
      i++;
    } else {
      if (length !== 0) {
        length = lps[length - 1]; // Lùi lại
      } else {
        lps[i] = 0;
        i++;
      }
    }
  }
  return lps;
}

function KMPSearch(text, pattern) {
  const M = pattern.length;
  const N = text.length;
  const lps = buildLPS(pattern);
  let i = 0; // index for text
  let j = 0; // index for pattern
  const foundIndexes = [];
  
  while (i < N) {
    if (pattern[j] === text[i]) {
      j++;
      i++;
    }
    
    if (j === M) {
      foundIndexes.push(i - j); // Found match!
      j = lps[j - 1];
    } else if (i < N && pattern[j] !== text[i]) {
      if (j !== 0) {
        j = lps[j - 1]; // KMP Magic: Không quay lại i, chỉ lùi j
      } else {
        i++;
      }
    }
  }
  return foundIndexes;
}

// === ConnectMe Spam Filter ===
const spamWords = ["bit.ly/spam", "free-money", "click-here"];

function isSpam(message) {
  const text = message.toLowerCase();
  for (const word of spamWords) {
    if (KMPSearch(text, word).length > 0) {
      return true;
    }
  }
  return false;
}

console.log(isSpam("Hello friends, click-here to get free-money!")); // true
```

```python [Python]
def build_lps(pattern: str) -> list:
    m = len(pattern)
    lps = [0] * m
    length = 0
    i = 1
    
    while i < m:
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1
    return lps

def kmp_search(text: str, pattern: str) -> list:
    n, m = len(text), len(pattern)
    if m == 0: return []
    
    lps = build_lps(pattern)
    i = j = 0
    results = []
    
    while i < n:
        if pattern[j] == text[i]:
            i += 1
            j += 1
            
        if j == m:
            results.append(i - j)
            j = lps[j - 1]
        elif i < n and pattern[j] != text[i]:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1
    return results

# Spam Check
text = "Check out this free-money link"
print(kmp_search(text, "free-money")) # [15]
```

:::

---

## 🏗️ Phần 2: System Design — Content Moderation Pipeline

KMP rất nhanh, nhưng nếu có 10,000 từ khóa spam, duyệt vòng lặp KMP 10,000 lần vẫn chậm. 

### 2.1. Aho-Corasick Algorithm
Để tìm **nhiều từ khóa cùng lúc** (Multi-pattern search), hệ thống thực tế dùng thuật toán Aho-Corasick (Kết hợp Trie + KMP). Quét văn bản đúng 1 lần là tìm được mọi từ cấm.

### 2.2. Pipeline Lọc Nội Dung Thực Tế

Nội dung không thể chỉ bị block bởi 1 thuật toán. Nó cần 1 Pipeline:

```mermaid
graph LR
    A[Message] --> B{Regex/KMP}
    B -->|Chứa từ cấm| C[Block]
    B -->|Sạch| D{Trained ML Model}
    D -->|99% Spam| C
    D -->|70% Spam| E[Queue cho Human Review]
    D -->|Sạch| F[Gửi tin nhắn]
```

1. **Rule-based (KMP / Regex / Aho-Corasick):** Block ngay các link lừa đảo đã biết (O(N) - Rất nhanh, chi phí rẻ).
2. **AI/ML Model (NLP):** Phân tích ngữ nghĩa xem có phải lừa đảo không (Chậm hơn, tốn CPU).
3. **Rate Limiting:** Nếu 1 user gửi 100 tin nhắn/phút, auto flag là bot.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Find the Index of the First Occurrence in a String (LeetCode #28 - Easy)
Bài toán KMP cơ bản. Cài đặt thuật toán KMP thay vì dùng hàm `indexOf()` có sẵn.
:::

::: warning 🎯 Bài tập 2: Rabin-Karp Algorithm
Một thuật toán String Matching khác dùng Hash (Rolling Hash). Hãy tìm hiểu cách Rabin-Karp hoạt động và so sánh với KMP.
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Hiểu nguyên lý mảng LPS của KMP (Không cần nhớ code, chỉ cần hiểu ý tưởng lùi con trỏ `j`)
- [ ] Biết tại sao Brute Force String Matching lại chậm trong trường hợp xấu nhất
- [ ] Hiểu Content Moderation Pipeline kết hợp Rule-based và AI

**Ngày tiếp theo:** [Day 16: Inverted Index + Full-text Search →](/dsa/tuan-3/day-16)
