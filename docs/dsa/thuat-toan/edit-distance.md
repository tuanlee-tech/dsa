# Edit Distance (Khoảng cách Edit & DP Nâng Cao)

> 💡 **Lưu ý**: Bài toán Edit Distance chính là **Levenshtein Distance** mà chúng ta đã học ở phần trước. Để tránh lặp lại, bài viết này sẽ xoáy sâu vào **Cách Tư Duy (Mental Model)** để giải quyết không chỉ Edit Distance mà mọi bài toán Quy hoạch động (DP) 2 Chuỗi (Two-String DP).

*(Tham khảo lại code chi tiết tại [Levenshtein Distance](/dsa/tuan-3/day-15)).*

## 1. Mental Model của DP Hai Chuỗi

Khi bạn đối mặt với các bài toán có 2 chuỗi như: 
- `Edit Distance` (Tính số thao tác biến s1 thành s2).
- `LCS` (Chuỗi con chung dài nhất).
- `Interleaving String` (Trộn s1 và s2 có ra s3 không).
- `Regular Expression Matching` (Regex).

**Tất cả đều giải quyết bằng 1 Template Chung:**
Ma trận 2D `dp[i][j]` (Mảng của mảng).

### Khởi tạo Ma trận DP

1. `dp[i][j]` luôn mang ý nghĩa: "Kết quả của bài toán nếu xét Chuỗi S1 đến vị trí `i`, và Chuỗi S2 đến vị trí `j`".
2. **Khởi tạo Hàng 0 và Cột 0:** Vô cùng quan trọng.
   - Hàng 0 `dp[0][j]`: Tức là chuỗi S1 là chuỗi RỖNG (`""`).
   - Cột 0 `dp[i][0]`: Tức là chuỗi S2 là chuỗi RỖNG (`""`).
   - *Ví dụ Edit Distance:* Biến chuỗi rỗng thành chuỗi dài `j` cần bao nhiêu bước Insert? Chính là `j` bước. Vậy hàng 0 điền `[0, 1, 2, 3...]`.
3. **Mối quan hệ chuyển đổi (State Transition):**
   Bạn chỉ được nhìn vào ký tự `s1[i-1]` và `s2[j-1]` hiện tại. Có 2 trường hợp:
   
   **Trường hợp 1: Giống nhau (`s1[i-1] === s2[j-1]`)**
   Tức là ký tự này không sinh ra chi phí gì mới, cũng không đóng góp gì rắc rối. Bạn kế thừa trực tiếp kết quả của bài toán NHỎ HƠN ngay trước đó.
   => Chép giá trị của ô chéo góc trái trên: `dp[i][j] = dp[i-1][j-1]`

   **Trường hợp 2: Khác nhau (`s1[i-1] !== s2[j-1]`)**
   Bạn phải chọn MỘT TRONG BA ngã rẽ, và lấy cái Tốt nhất (Min/Max tùy bài):
   - Nhìn lên Ô trên `dp[i-1][j]`: Đại diện cho thao tác XÓA (Delete).
   - Nhìn sang Ô trái `dp[i][j-1]`: Đại diện cho thao tác THÊM (Insert).
   - Nhìn Ô chéo `dp[i-1][j-1]`: Đại diện cho thao tác THAY THẾ (Replace).

---

## 2. Kỹ thuật Tối ưu Bộ Nhớ (Space Optimization) từ 2D xuống 1D

Điểm yếu chí mạng của Edit Distance/LCS là tốn RAM `O(M*N)`. Với 2 chuỗi gen DNA dài 10,000 ký tự. Mảng 2D sẽ là `10,000 x 10,000 = 100,000,000` phần tử. App sẽ bị Crash (Out of Memory).

**Phân tích kỹ:** Ở quy tắc điền bảng số 3, để tính được Ô Hiện Tại `dp[i][j]`, ta thực sự CHỈ CẦN nhìn vào 3 ô kề cạnh (Ô trên, Ô trái, Ô chéo). Ta hoàn toàn **không cần thiết** phải giữ lại các hàng `i-2`, `i-3` trong RAM!

=> Ta có thể biến mảng 2D thành **2 mảng 1D** (`prevRow` và `currRow`).

### Code Tối Ưu O(N) Space

```javascript [JavaScript (Edit Distance Space Optimized)]
function editDistance1D(word1, word2) {
  let m = word1.length;
  let n = word2.length;
  
  // Đảm bảo n luôn là chuỗi ngắn hơn để mảng 1D càng bé càng tốt
  if (m < n) {
    [word1, word2] = [word2, word1];
    [m, n] = [n, m];
  }
  
  // Chỉ tạo 2 mảng dài N
  let prevRow = new Array(n + 1).fill(0);
  let currRow = new Array(n + 1).fill(0);
  
  // Khởi tạo hàng 0
  for (let j = 0; j <= n; j++) {
    prevRow[j] = j;
  }
  
  // Chạy vòng lặp
  for (let i = 1; i <= m; i++) {
    // Khởi tạo cột đầu tiên của hàng hiện tại
    currRow[0] = i; 
    
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        currRow[j] = prevRow[j - 1]; // Nhìn ô chéo ở hàng trên
      } else {
        currRow[j] = Math.min(
          prevRow[j],      // Xóa (Nhìn ô trên)
          currRow[j - 1],  // Thêm (Nhìn ô trái)
          prevRow[j - 1]   // Thay thế (Nhìn ô chéo)
        ) + 1;
      }
    }
    
    // Copy currRow lên prevRow để cày tiếp hàng sau
    // (Lưu ý phải copy giá trị, không gắn reference)
    prevRow = [...currRow];
  }
  
  return prevRow[n];
}
```

## 3. Bài học đúc kết
Bất cứ khi nào phỏng vấn viên gật đầu với code 2D DP của bạn, hãy chủ động nói: *"Vì bài này quá trình chuyển đổi trạng thái (State Transition) chỉ cần hàng liền trước, em có thể tối ưu Space Complexity từ `O(M*N)` xuống `O(Min(M, N))` bằng cách dùng Rolling Array (Mảng cuộn)"*. Bạn sẽ thể hiện mình là một Kỹ sư phần mềm hiểu rõ việc quản lý Resource của Hệ thống.
