# Knapsack Problem (Bài Toán Cái Túi)

> 💡 **Khái niệm**: Bài toán Cái Túi (Knapsack) là "Bài học vỡ lòng" của thế giới Quy Hoạch Động (Dynamic Programming - DP). Nếu bạn không vượt qua được cái túi này, bạn sẽ mãi lúng túng với DP.

## 1. Khái niệm cốt lõi

**Tình huống (Analogy):**
Bạn là một tên trộm đột nhập vào nhà giàu. Bạn mang theo 1 cái Túi (Knapsack) chỉ chứa được tối đa **W = 50kg**. 
Trong nhà có N đồ vật (TV, Vàng, Kim cương, Laptop...). Mỗi đồ vật có 2 chỉ số:
- Trọng lượng (Weight)
- Giá trị (Value - Giá tiền)

**Nhiệm vụ:** Chọn các đồ vật bỏ vào túi sao cho **Tổng Giá Trị lớn nhất**, nhưng Tổng Trọng Lượng không được vượt quá 50kg. Đặc biệt, đây là bài toán **0/1 Knapsack**: Mỗi đồ vật chỉ được chọn 1 lần (Có hoặc Không, 0 hoặc 1). Bạn không thể "cưa đôi" cái TV để lấy một nửa.

### Tư duy Greedy (Tham lam) BỊ SAI
Nếu bạn nghĩ: *"Cứ ưu tiên nhặt đồ có Tỉ lệ Giá/Kg cao nhất trước"*. Hãy thử trường hợp này:
- Túi: 50kg.
- Đồ 1: 10kg, Giá $60 (Tỉ lệ 6).
- Đồ 2: 20kg, Giá $100 (Tỉ lệ 5).
- Đồ 3: 30kg, Giá $120 (Tỉ lệ 4).
Greedy nhặt Đồ 1 (Còn 40kg). Nhặt tiếp Đồ 2 (Còn 20kg). Không nhặt được Đồ 3. Tổng giá: **$160**.
Nhưng đáp án tối ưu là nhặt Đồ 2 và Đồ 3: Tổng giá **$220** (Đúng bằng 50kg). Tham lam bị sai! Ta phải dùng DP.

---

## 2. Ứng dụng trong System Design

Dù nghe giống trò chơi, 0/1 Knapsack giải quyết các bài toán Tối ưu hóa Ràng buộc (Constraint Optimization) cốt lõi của Backend:
- **Cloud Resource Allocation:** Bạn thuê 1 máy chủ có 16GB RAM (Capacity). Có 10 dịch vụ Microservices (Weights = RAM tiêu thụ, Values = Lợi nhuận mang lại). Chọn dịch vụ nào chạy trên máy này để đạt lợi nhuận cao nhất?
- **Load Balancing:** Sắp xếp các gói tin có dung lượng khác nhau vào các băng thông mạng có hạn.
- **Lập lịch quảng cáo:** 1 slot quảng cáo dài 60 giây. Làm sao nhét các Video Quảng cáo (15s, 30s) có giá tiền khác nhau vào sao cho Doanh thu Max.

---

## 3. Code Implementation (Quy Hoạch Động 2D & 1D)

Quy tắc chia bài toán nhỏ (Subproblem): 
Ở mỗi đồ vật thứ `i`, và ở mức dung lượng túi hiện tại là `w`. Tên trộm có 2 lựa chọn:
1. **Không lấy:** Giá trị bằng với bài toán không có đồ vật này (Giữ nguyên).
2. **Lấy:** Giá trị bằng (Giá tiền đồ `i`) + (Giá trị túi sau khi đã trừ đi cân nặng của đồ `i`).
-> Ta lấy `Math.max(Lựa chọn 1, Lựa chọn 2)`.

::: code-group

```javascript [JavaScript (DP 2D - Dễ hiểu nhất)]
// W: Dung lượng tối đa của túi
// wt: Mảng cân nặng các đồ vật
// val: Mảng giá trị tương ứng
// n: Số lượng đồ vật
function knapsack01(W, wt, val, n) {
  // Bảng DP (n+1) hàng, (W+1) cột
  const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= W; w++) {
      // Đồ vật hiện tại nặng hơn dung lượng túi đang xét -> KHÔNG THỂ LẤY
      if (wt[i - 1] > w) {
        dp[i][w] = dp[i - 1][w]; 
      } 
      // CÓ THỂ LẤY -> Chọn MAX giữa Lấy và Không Lấy
      else {
        dp[i][w] = Math.max(
          dp[i - 1][w], // Không lấy
          val[i - 1] + dp[i - 1][w - wt[i - 1]] // Lấy
        );
      }
    }
  }

  return dp[n][W]; // Kết quả lớn nhất nằm ở ô dưới cùng bên phải
}

const val = [60, 100, 120];
const wt = [10, 20, 30];
const W = 50;
console.log(knapsack01(W, wt, val, val.length)); // 220
```

```javascript [JavaScript (DP 1D - Tối ưu Bộ nhớ O(W))]
// Thay vì tạo bảng 2D tốn O(N*W) RAM, ta chỉ cần 1 mảng 1D dài W.
// Bí quyết: Chạy vòng lặp W ngược từ lớn về nhỏ để không đè lên dữ liệu cũ.
function knapsack1D(W, wt, val, n) {
  const dp = new Array(W + 1).fill(0);

  for (let i = 0; i < n; i++) {
    // Chạy ngược từ W về sức nặng của đồ vật hiện tại
    for (let w = W; w >= wt[i]; w--) {
      dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
    }
  }

  return dp[W];
}
```
:::

## 4. Các biến thể Knapsack
Trong phỏng vấn, bạn sẽ hiếm khi thấy người ta hỏi "Viết giải thuật túi Knapsack". Họ sẽ bẻ lái nó thành các câu chuyện khác, nhưng cốt lõi vẫn y chang:
- **Unbounded Knapsack (Túi vô hạn):** Mỗi đồ vật được nhặt *Nhiều lần*. (Ví dụ: Cho các tờ tiền mệnh giá 1, 5, 10. Tìm số tờ ít nhất đổi được 100 đồng - Coin Change Problem).
- **Fractional Knapsack (Túi có thể cưa đôi):** Đồ vật có thể cắt nhỏ ra (Ví dụ: Bột vàng, Đường, Gạo). => Đối với loại này, thuật toán Greedy (Tính tỉ lệ Giá/Kg) LẠI ĐÚNG và nhanh hơn DP!
