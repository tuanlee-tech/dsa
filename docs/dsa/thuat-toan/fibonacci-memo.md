# Fibonacci & Memoization (Nhập Môn Quy Hoạch Động)

> 💡 **Khái niệm**: Dãy Fibonacci là nơi hoàn hảo nhất để khởi đầu hành trình Quy Hoạch Động (Dynamic Programming). Bằng kỹ thuật **Memoization (Ghi nhớ / Bảng nháp)**, chúng ta có thể biến một thuật toán siêu rùa bò $O(2^N)$ thành thuật toán chớp mắt $O(N)$.

*(Nội dung này là nền tảng cốt lõi cho mọi bài toán DP ở những phần trước).*

## 1. Nỗi đau của Đệ quy ngây thơ (Naive Recursion)

Dãy Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13, 21...
Số tiếp theo bằng tổng 2 số liền trước: `F(n) = F(n-1) + F(n-2)`

Nếu bạn viết code ngây thơ như trong sách giáo khoa:
```javascript
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}
```
**Chuyện gì xảy ra khi gọi `fib(50)`?**
- Để tính `fib(50)`, CPU phải tính `fib(49)` và `fib(48)`.
- Để tính `fib(49)`, CPU lại phải tính `fib(48)` và `fib(47)`.
- Nhận ra điều gì không? `fib(48)` bị **TÍNH ĐI TÍNH LẠI** hàng triệu lần! Cây đệ quy bùng nổ theo cấp số nhân $O(2^N)$. Máy tính của bạn sẽ treo hoàn toàn.

---

## 2. Memoization (Top-Down) - Ghi nhớ

**Giải pháp:** Hãy đưa cho CPU một "cuốn sổ nháp" (Memo/Cache). 
Mỗi khi tính xong `fib(48)`, ta ghi kết quả vào sổ: `sổ[48] = 4807526976`.
Lần sau nếu ai đòi `fib(48)` nữa, ta mở sổ ra chép kết quả luôn O(1), không thèm tính lại!

::: code-group
```javascript [JavaScript (Top-Down Memoization)]
function fibMemo(n, memo = {}) {
  // 1. Kiểm tra sổ nháp trước
  if (n in memo) return memo[n];
  
  // 2. Base cases
  if (n <= 1) return n;
  
  // 3. Tính toán và GHI VÀO SỔ NHÁP trước khi return
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  
  return memo[n];
}

console.log(fibMemo(50)); // Ra kết quả ngay lập tức: 12586269025
```
:::
**Phân tích:** Thuật toán đi từ đỉnh `fib(50)` gọi dần xuống đáy `fib(1)` (Top-Down). Độ phức tạp giảm từ $O(2^N)$ xuống thần tốc **$O(N)$**. 

---

## 3. Tabulation (Bottom-Up) - Kẻ bảng

Memoization dùng Đệ quy nên vẫn có khuyết điểm: Nổ Call Stack. Nếu bạn gọi `fib(10000)`, hệ điều hành sẽ báo lỗi Stack Overflow.
Các Pro Coder thường chuộng cách **Bottom-Up (Từ dưới lên)**: Không dùng đệ quy, chỉ dùng Vòng lặp.

**Ý tưởng:** Ta không bắt đầu từ số 50. Ta bắt đầu từ 0 và 1. Ta điền kết quả dần dần lên cái bảng (Array).

::: code-group
```javascript [JavaScript (Bottom-Up Tabulation)]
function fibTab(n) {
  if (n <= 1) return n;
  
  const dp = new Array(n + 1);
  dp[0] = 0;
  dp[1] = 1;
  
  // Xây dựng dần từ đáy lên đỉnh
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  
  return dp[n];
}
```
:::

## 4. Tối ưu cực hạn (O(1) Space)

Nhìn vào cách Tabulation ở trên, ta thấy để tính `dp[i]`, ta chỉ cần quan tâm đúng **2 số gần nhất** là `dp[i-1]` và `dp[i-2]`. Vậy cớ sao ta phải tạo ra mảng `dp` lưu trữ cả triệu phần tử làm gì?
=> Bỏ mảng đi. Xài 2 biến là đủ!

```javascript [JavaScript (O(1) Space Optimization)]
function fibUltimate(n) {
  if (n <= 1) return n;
  
  let prev2 = 0; // F(0)
  let prev1 = 1; // F(1)
  
  for (let i = 2; i <= n; i++) {
    let curr = prev1 + prev2;
    // Dịch 2 biến lên 1 nhịp cho vòng lặp sau
    prev2 = prev1;
    prev1 = curr;
  }
  
  return prev1;
}
```

## 5. Kết luận về DP (Quy Hoạch Động)

Qua bài Fibonacci, bạn đã hiểu quy trình 3 bước bẻ khóa mọi bài Toán DP:
1. **Tìm Recursive Relation (Công thức hồi quy):** `F(n) = F(n-1) + F(n-2)`.
2. **Memoization / Tabulation:** Lưu trữ kết quả (Cache) để chống tính toán dư thừa -> Đạt $O(N)$ Time.
3. **Space Optimization (Tùy chọn):** Quan sát xem có cần lưu toàn bộ bảng không, hay chỉ cần vài biến lưu trạng thái liền kề -> Đạt $O(1)$ Space.
