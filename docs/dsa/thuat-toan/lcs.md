# Longest Common Subsequence (LCS)

> 💡 **Khái niệm**: Bài toán Tìm Chuỗi Con Chung Dài Nhất. Một Subsequence (Chuỗi con) không bắt buộc phải nằm liên tiếp nhau, nhưng BẮT BUỘC phải giữ nguyên thứ tự (Left to Right).

*(Nội dung này mở rộng từ [Day 28: LCS & Diff Algorithm](/dsa/tuan-4/day-28)).*

## 1. Khái niệm cốt lõi

**Phân biệt Substring và Subsequence:**
- Chuỗi gốc: `ABCDEF`
- **Substring (Chuỗi liền kề):** `BCD`, `CDE`. (Nếu chọn `BDF` là sai vì nó bị rỗng ở giữa).
- **Subsequence (Chuỗi con mảng):** `BDF`, `ABE`, `ACE`. (Được quyền nhảy cóc, miễn là giữ đúng thứ tự từ trái sang phải).

**Bài toán LCS:** 
Cho 2 chuỗi `S1 = "AGGTAB"` và `S2 = "GXTXAYB"`. 
Tìm Subsequence giống nhau và dài nhất giữa 2 chuỗi.
=> Kết quả: `"GTAB"` (Độ dài 4).

### Big O Analysis
Giống như Levenshtein Distance, LCS là một bài toán kinh điển giải bằng **Dynamic Programming (Quy hoạch động)** ma trận 2D.
- **Thời gian (Time):** `O(M * N)` 
- **Không gian (Space):** `O(M * N)`

---

## 2. Ứng dụng trong System Design

LCS không phải để đem đi tìm kiếm thông thường, nó là cốt lõi của công nghệ **Lưu trữ & Hiển thị Sự khác biệt (Diffing)**:
- **Git Diff / Linux `diff` command:** Khi bạn commit code, Git không bao giờ lưu toàn bộ file mới đè lên file cũ. Nó chạy thuật toán LCS để tìm ra những dòng code mà cả 2 bản ĐỀU GIỐNG NHAU. Từ đó, Git suy ra được những dòng màu Đỏ (Đã bị xóa) và những dòng màu Xanh (Mới thêm vào).
- **React Virtual DOM Diffing:** Thuật toán React Reconciler sử dụng một biến thể Heuristic của LCS (Với vòng lặp O(N)) để phát hiện phần tử UI nào bị thay đổi để chỉ Render lại đúng phần tử đó.
- **So sánh DNA:** Tìm điểm chung dài nhất giữa chuỗi Gen người và khỉ để đo lường tiến hóa.

---

## 3. Code Implementation (Quy Hoạch Động 2D)

Quy tắc điền bảng DP của LCS cực kỳ đơn giản:
1. Nếu ký tự tại s1[i] và s2[j] GIỐNG NHAU: Bằng ô xéo (Đã giải quyết phần tiền tố) + 1.
2. Nếu KHÁC NHAU: Kế thừa giá trị LỚN NHẤT từ ô ở trên (Bỏ ký tự s1) hoặc ô ở trái (Bỏ ký tự s2).

::: code-group

```javascript [JavaScript (Tính độ dài LCS)]
function longestCommonSubsequence(text1, text2) {
  const m = text1.length;
  const n = text2.length;
  
  // Tạo ma trận DP, khởi tạo bằng 0
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  
  // Điền bảng DP
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        // Giống nhau -> Đường chéo + 1
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        // Khác nhau -> Kế thừa cục bộ lớn nhất từ trên hoặc trái
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  
  return dp[m][n]; // Trả về độ dài chuỗi LCS
}

console.log(longestCommonSubsequence("abcde", "ace")); // 3 (Chuỗi là "ace")
```
:::

## 4. Khôi phục Chuỗi LCS (Backtracking)
Hàm ở trên chỉ trả về con số (Ví dụ: 4). Để In ra được chữ `"GTAB"`, ta phải viết hàm truy vết ngược (Backtrack) lại bảng DP.
- Bắt đầu từ góc dưới cùng bên phải `dp[m][n]`.
- Nhìn ngược lại: Nếu `text1[i] == text2[j]`, ta nhét chữ đó vào mảng kết quả, rồi lùi xéo `(i-1, j-1)`.
- Nếu khác nhau, ta so sánh ô trên và ô trái, ô nào Lớn Hơn thì lùi về hướng đó.

## 5. Mối quan hệ với Git (Bonus Phỏng Vấn)
Khi người phỏng vấn hỏi: *"Làm sao từ LCS mà suy ra được Git Diff?"*
Trả lời: 
- Bạn tìm ra LCS (Phần giống nhau không thay đổi). 
- Bất kỳ ký tự nào của chuỗi CŨ mà **KHÔNG NẰM TRONG LCS**, nó chính là **Ký tự bị xóa (-)**.
- Bất kỳ ký tự nào của chuỗi MỚI mà **KHÔNG NẰM TRONG LCS**, nó chính là **Ký tự được thêm vào (+)**.
