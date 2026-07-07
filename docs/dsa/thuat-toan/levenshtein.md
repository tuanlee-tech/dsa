# Levenshtein Distance (Khoảng cách Edit)

> 💡 **Khái niệm**: Levenshtein Distance đo lường độ chênh lệch (khoảng cách) giữa hai chuỗi ký tự. Nói cách khác, nó tính **Số lượng thao tác tối thiểu** (Thêm, Xóa, Thay thế 1 ký tự) cần thiết để biến chuỗi A thành chuỗi B.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Bạn gõ nhầm từ `SUNDAY` thành `SATURDAY`.
Hệ thống làm sao biết "À, ý anh là Sunday đúng không?"
Nó tính khoảng cách Levenshtein:
- Đổi S thành S (Bỏ qua)
- Thêm A
- Đổi U thành T
- Cầm U chèn vào
- R, D, A, Y giống nhau.
Kết quả: Khoảng cách là 3 (Cần 3 thao tác biến đổi). Khoảng cách càng nhỏ, 2 từ càng giống nhau!

### 3 thao tác biến đổi:
1. **Insert (Thêm):** `cat` -> `cats` (Tốn 1)
2. **Delete (Xóa):** `dog` -> `do` (Tốn 1)
3. **Replace (Thay thế):** `hat` -> `cat` (Tốn 1)

---

## 2. Ứng dụng trong ConnectMe & System Design

Levenshtein là thuật toán đằng sau những tính năng có cảm giác "Thông minh" nhất của sản phẩm:
- **Did you mean? (Sửa lỗi chính tả):** Google Search hay ElasticSearch. Khi user gõ `Connnectme` (Dư chữ n), hệ thống quét DB thấy khoảng cách với `ConnectMe` chỉ là 1. Nó tự động gợi ý kết quả đúng.
- **Fuzzy Search (Tìm kiếm mờ):** Trong ô tìm kiếm của ConnectMe, user gõ sai tên bạn bè, hệ thống vẫn hiện ra đúng người.
- **Git Diff:** Tính toán xem đoạn code mới của bạn đã thay đổi bao nhiêu ký tự so với bản cũ để hiển thị màu Xanh/Đỏ trong Pull Request.
- **Bioinformatics:** Đo khoảng cách giữa 2 chuỗi gen (DNA sequence alignment) để xem 2 cá thể có họ hàng gần không.

---

## 3. Code Implementation (Quy Hoạch Động - DP)

Đây là một bài toán **Dynamic Programming (Quy hoạch động)** kinh điển dạng Ma trận 2D. 
Ý tưởng: Để biến `SUNDAY` thành `SATURDAY`, ta biến từng tiền tố (prefix) nhỏ trước, lưu kết quả vào bảng. Lấy kết quả bài nhỏ làm nền tảng tính bài lớn.

::: code-group

```javascript [JavaScript (Quy hoạch động 2D)]
function levenshteinDistance(s1, s2) {
  const m = s1.length;
  const n = s2.length;
  
  // Tạo ma trận dp kích thước (m+1) x (n+1)
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  
  // Khởi tạo hàng đầu và cột đầu (Biến 1 chuỗi thành rỗng)
  for (let i = 0; i <= m; i++) dp[i][0] = i; // Xóa i ký tự
  for (let j = 0; j <= n; j++) dp[0][j] = j; // Thêm j ký tự
  
  // Duyệt để điền bảng DP
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      // Nếu 2 ký tự giống nhau -> Không mất thao tác nào, lấy kết quả đường chéo
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        // Nếu khác nhau, chọn thao tác TỐI ƯU NHẤT (Min) trong 3 cách + 1
        dp[i][j] = Math.min(
          dp[i - 1][j],    // Delete
          dp[i][j - 1],    // Insert
          dp[i - 1][j - 1] // Replace
        ) + 1;
      }
    }
  }
  
  return dp[m][n]; // Ô cuối cùng là kết quả
}

console.log(levenshteinDistance("horse", "ros")); // 3
console.log(levenshteinDistance("intention", "execution")); // 5
```
:::

### Big O Analysis
- **Thời gian (Time):** `O(M * N)` (M, N là độ dài 2 chuỗi) - Phải duyệt qua toàn bộ ma trận.
- **Không gian (Space):** `O(M * N)` lưu ma trận 2D. *(Có thể tối ưu xuống `O(Min(M,N))` bằng cách chỉ lưu 2 hàng của ma trận vì DP chỉ nhìn vào hàng trước đó).*

## 4. Tối ưu Thực Tế (Symmetry Delete Spelling Algorithm)
Trong thực tế (như ElasticSearch), nếu quét O(N*M) cho hàng triệu từ trong Từ điển thì quá chậm. Người ta kết hợp Levenshtein với **SymSpell**. Thay vì kiểm tra Edit Distance lúc người dùng Gõ phím, hệ thống **Xóa sẵn** các ký tự của Từ điển (Sinh sẵn các biến thể lỗi) và lưu vào Hash Map. Lúc user gõ, tốc độ kiểm tra lỗi chính tả giảm xuống **O(1)**!
