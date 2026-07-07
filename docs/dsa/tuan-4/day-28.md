# Day 28: LCS + Diff Algorithm

> 💡 **Pattern tuần này**: *"Production = khi mọi thứ có thể fail. Resilience là thiết kế cho failure, không phải chống failure."*

## 🎬 Tình Huống ConnectMe

> *"ConnectMe ra mắt tính năng 'Lịch sử chỉnh sửa bài viết' (Edit History). Giống như Facebook, khi bấm vào, user sẽ thấy chữ nào bị xóa (màu đỏ gạch ngang), chữ nào được thêm vào (màu xanh). Làm sao để so sánh văn bản cũ và văn bản mới để tạo ra bản Diff (sự khác biệt) tối ưu như Git đang làm?"*

**Tuần này:** Resilience | **Ngày:** 28/30 | **Độ khó:** Hard | **Thời gian:** 40 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Longest Common Subsequence (LCS)

### 1.1. Khái niệm cốt lõi (Quy hoạch động - Dynamic Programming)

**Bài toán LCS (Chuỗi con chung dài nhất):**
- Text 1 (Cũ): `A B C D E`
- Text 2 (Mới): `A C X E`
- LCS: `A C E` (Chuỗi chung dài nhất không cần đứng liền kề, nhưng phải giữ đúng thứ tự).

Từ LCS, ta suy ra được Diff (Sự thay đổi):
- Cữ nào nằm trong LCS (A, C, E): Giữ nguyên.
- Chữ nào ở Text 1 nhưng KHÔNG có trong LCS (B, D): Màu đỏ (Bị Xóa).
- Chữ nào ở Text 2 nhưng KHÔNG có trong LCS (X): Màu xanh (Được Thêm).
-> Diff: `A (-B) C (-D) (+X) E`

### 1.2. Code Implementation (Quy hoạch động O(M*N))

Tạo một bảng ma trận (Grid) `DP[M+1][N+1]`.
- Nếu ký tự giống nhau: `DP[i][j] = 1 + DP[i-1][j-1]` (Đi chéo).
- Nếu khác nhau: Lấy max của ô bên trái hoặc ô bên trên `DP[i][j] = max(DP[i-1][j], DP[i][j-1])`.

::: code-group

```javascript [JavaScript]
function getDiff(text1, text2) {
  const arr1 = text1.split(' ');
  const arr2 = text2.split(' ');
  const m = arr1.length;
  const n = arr2.length;
  
  // Xây bảng DP cho LCS
  const dp = Array(m + 1).fill().map(() => Array(n + 1).fill(0));
  
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (arr1[i - 1] === arr2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  
  // Truy vết ngược từ cuối bảng để lấy Diff
  const diff = [];
  let i = m, j = n;
  
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && arr1[i - 1] === arr2[j - 1]) {
      // Giống nhau (Không thay đổi)
      diff.unshift({ text: arr1[i - 1], type: 'none' });
      i--; j--;
    } 
    // Rẽ nhánh dựa trên số lớn hơn trong bảng DP
    else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      // Có trong arr2, không có trong LCS -> Thêm mới
      diff.unshift({ text: arr2[j - 1], type: 'added' });
      j--;
    } 
    else if (i > 0 && (j === 0 || dp[i][j - 1] < dp[i - 1][j])) {
      // Có trong arr1, không có trong arr2 -> Xóa bỏ
      diff.unshift({ text: arr1[i - 1], type: 'removed' });
      i--;
    }
  }
  
  return diff;
}

// Test
const oldStr = "Tôi thích ăn phở bò";
const newStr = "Tôi thích ăn bún chả";
console.log(getDiff(oldStr, newStr));
/*
[
  { text: 'Tôi', type: 'none' },
  { text: 'thích', type: 'none' },
  { text: 'ăn', type: 'none' },
  { text: 'phở', type: 'removed' },
  { text: 'bò', type: 'removed' },
  { text: 'bún', type: 'added' },
  { text: 'chả', type: 'added' }
]
*/
```
:::

---

## 🏗️ Phần 2: System Design — Version Control (Git) & Collaborative Editing (Google Docs)

### 2.1. Tại sao Git nhanh? (Thuật toán Myers Diff)
Thuật toán DP LCS bên trên tốn O(M*N). Nếu file code dài 10,000 dòng, mảng 2D tốn rất nhiều RAM và tính toán chậm.
**Git** sử dụng thuật toán **Myers Diff O(ND)**, cực kỳ tối ưu vì nó nhận định rằng: *Trong thực tế code, chúng ta chỉ thay đổi một vài dòng (D rất nhỏ), không phải sửa toàn bộ file*.

### 2.2. Operational Transformation (OT) - Google Docs
Khi 2 user cùng gõ trên 1 văn bản cùng 1 lúc (Real-time Collaboration), Server không dùng Git Diff vì nó sinh ra Conflict liên tục.
Các hệ thống như Google Docs hay Figma dùng **OT (Operational Transformation)** hoặc **CRDT (Conflict-free Replicated Data Type)**. 
- Mọi thao tác gõ phím được gửi lên dưới dạng một Operation (Ví dụ: `Insert("X", index=5)`).
- Server sẽ dùng thuật toán để "Transform" các Operations từ nhiều user lại sao cho ai cũng có chung một kết quả cuối cùng mà không bao giờ bị conflict.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Longest Common Subsequence (LeetCode #1143 - Medium)
Gõ lại thuật toán Quy hoạch động LCS cơ bản. Bài này là khuôn mẫu cho rất nhiều bài String DP khác.
:::

::: warning 🎯 Bài tập 2: Edit Distance (LeetCode #72 - Medium)
Tương tự LCS, nhưng tính toán số phép biến đổi ÍT NHẤT (Thêm, Sửa, Xóa) để biến chữ A thành chữ B. Rất hay ứng dụng trong thuật toán Sửa Lỗi Chính Tả (Spell check).
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Hiểu tư duy quy hoạch động (DP) trong việc lập bảng giải bài toán lớn từ các bài toán con
- [ ] Biết cách dựa vào bảng DP của LCS để truy vết (Backtrack) ra đoạn văn bản bị sửa (Diff)
- [ ] Phân biệt được khi nào dùng Diff, khi nào dùng OT/CRDT (cho Real-time)

**Ngày tiếp theo:** [Day 29: System Design Tổng Hợp →](/dsa/tuan-4/day-29)
