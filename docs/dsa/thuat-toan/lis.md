# Longest Increasing Subsequence (LIS)

> 💡 **Khái niệm**: Bài toán Chuỗi con tăng dài nhất (LIS). Cho một dãy số, tìm một chuỗi con (không bắt buộc nằm liền kề) sao cho các phần tử trong chuỗi đó được **sắp xếp tăng dần** và **dài nhất có thể**.

## 1. Khái niệm cốt lõi

**Tình huống:**
Mảng: `[10, 9, 2, 5, 3, 7, 101, 18]`
- Nếu chọn Subsequence: `[10, 2, 5]` -> Bị sai vì `10` rồi rớt xuống `2` (Không tăng dần).
- Nếu chọn Subsequence: `[2, 5, 7, 18]` -> Đúng. Tăng dần. (Độ dài 4).
- Nếu chọn Subsequence: `[2, 3, 7, 101]` -> Đúng. Tăng dần. (Độ dài 4).
=> Đáp án LIS là 4.

Đây là bài toán **Dynamic Programming (Quy hoạch động)** mẫu mực, giúp rèn luyện tư duy chia bài toán lớn thành các bài toán nhỏ lặp lại (Overlapping Subproblems).

### Big O Analysis

| Thuật toán | Độ phức tạp | Giải thích |
|------------|-------------|------------|
| DP 1D (Căn bản) | **O(N²)** | Dùng 2 vòng lặp lồng nhau. Phổ biến nhất. |
| DP + Binary Search | **O(N log N)**| Mức độ Hard (Thi đấu Tin học). Tối ưu thần sầu. |

---

## 2. Ứng dụng trong System Design

LIS thường là bài toán Core (Lõi) nằm ẩn bên trong các logic phức tạp:
- **Git Diff / Patience Diff:** Các thuật toán nâng cao để so sánh file text và tìm ra sự khác biệt sử dụng LIS để ghép (Match) các dòng code giống hệt nhau mà không làm thay đổi thứ tự code (Dòng 5 bên này phải khớp dòng >5 bên kia).
- **Card Games (AI):** Game bài Patience (Solitaire), tính toán nước đi tốt nhất.
- **Data Analytics:** Tìm xu hướng tăng trưởng dài nhất của một mã Chứng khoán bỏ qua các nhiễu động nhỏ ở giữa.

---

## 3. Code Implementation

Chúng ta sẽ implement cách 1: DP `O(N²)`. Cách này đủ để pass 90% các vòng phỏng vấn.

**Ý tưởng DP:**
Tạo mảng `dp` dài bằng mảng gốc. `dp[i]` mang ý nghĩa: "Độ dài LIS kết thúc tại vị trí `i` là bao nhiêu?".
- Ban đầu, mọi số đứng 1 mình đều là chuỗi tăng dần độ dài 1 => `dp` toàn số 1.
- Duyệt `i` từ 1 đến cuối mảng.
- Ở mỗi `i`, nhìn lại TẤT CẢ các số `j` đứng trước nó (`j` từ 0 đến `i-1`).
- Nếu số ở `i` LỚN HƠN số ở `j` (Thỏa mãn tính tăng dần), ta cập nhật: `dp[i] = Math.max(dp[i], dp[j] + 1)`.

::: code-group

```javascript [JavaScript (Quy hoạch động O(N^2))]
function lengthOfLIS(nums) {
  if (nums.length === 0) return 0;

  // dp[i] là độ dài LIS kết thúc tại index i
  const dp = new Array(nums.length).fill(1);
  let maxLength = 1;

  for (let i = 1; i < nums.length; i++) {
    // Nhìn lại các phần tử đứng trước
    for (let j = 0; j < i; j++) {
      // Nếu số sau lớn hơn số trước -> Dấu hiệu của Dãy Tăng
      if (nums[i] > nums[j]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
    // Cập nhật kỷ lục ngay trong lúc chạy vòng i
    maxLength = Math.max(maxLength, dp[i]);
  }

  return maxLength;
}

console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])); // 4
```

```javascript [JavaScript (O(N log N) - Tham lam + Binary Search)]
// Dành cho ai muốn ăn điểm tuyệt đối từ phỏng vấn viên Google/Meta
function lengthOfLIS_NLogN(nums) {
  const tails = []; // tails[i] lưu phần tử nhỏ nhất của tất cả các dãy tăng có độ dài i+1

  for (let num of nums) {
    let left = 0;
    let right = tails.length;

    // Binary search tìm vị trí của num trong mảng tails
    while (left < right) {
      let mid = left + Math.floor((right - left) / 2);
      if (tails[mid] < num) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }

    // Nếu num lớn hơn mọi phần tử, nhét vào cuối (Tạo kỷ lục LIS mới)
    if (left === tails.length) {
      tails.push(num);
    } else {
      // Nếu không, ghi đè để tails luôn chứa phần tử nhỏ nhất có thể (Tiềm năng ghép thêm phía sau)
      tails[left] = num;
    }
  }

  return tails.length;
}
```
:::

## 4. Dấu hiệu nhận biết bài LIS
Khi bài toán yêu cầu tìm "Dãy con dài nhất", "Số phần tử cần xóa ít nhất để mảng được sắp xếp", hoặc cho 2 mảng lộn xộn yêu cầu nối các điểm không cắt nhau (Building Bridges)... Đó đều là những "cú lừa" bọc đường của bài toán LIS. Hãy luôn nhạy bén với từ khóa **"Dãy con" (Subsequence)**.
