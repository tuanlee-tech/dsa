# Day 19: Sliding Window + Rate Limiter

> 💡 **Pattern tuần này**: *"Thông minh = DSA + Data. Không có thuật toán đúng, dữ liệu chỉ là rác."*

## 🎬 Tình Huống ConnectMe

> *"Có một IP spammer đang dùng tool tạo hàng loạt tài khoản giả mạo (bot). Chúng gọi API `/register` 500 lần/giây, làm cháy server. Cần phải thiết lập Rate Limiter: Mỗi IP chỉ được phép gọi API 10 lần / 1 phút. Dùng thuật toán nào để tính toán và block thật chính xác?"*

**Tuần này:** Intelligence | **Ngày:** 19/30 | **Độ khó:** Medium | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Sliding Window (Cửa sổ trượt)

### 1.1. Khái niệm cốt lõi

**Analogy:** Ống kính máy quay phim lướt ngang qua một bức tranh dài. Bạn chỉ nhìn thấy một khung hình nhất định tại một thời điểm. Khi ống kính dịch qua phải, cảnh mới đi vào khung hình bên phải, cảnh cũ rớt ra khỏi khung hình bên trái.

Trong thuật toán, **Sliding Window** là kỹ thuật tạo một "cửa sổ" (ví dụ độ dài K) quét qua một Array/String. Nó giúp giảm thời gian chạy từ `O(n²)` xuống `O(n)`.

### 1.2. Code Implementation (Sliding Window Algorithm)

::: code-group

```javascript [JavaScript]
// Bài toán: Tìm tổng lớn nhất của K phần tử liên tiếp trong mảng.
// Brute Force: O(n*K)
// Sliding Window: O(n)

function maxSubarraySum(arr, k) {
  if (arr.length < k) return null;
  
  let maxSum = 0;
  let tempSum = 0;
  
  // 1. Khởi tạo window ban đầu (K phần tử đầu tiên)
  for (let i = 0; i < k; i++) {
    maxSum += arr[i];
  }
  tempSum = maxSum;
  
  // 2. Trượt window sang phải
  for (let i = k; i < arr.length; i++) {
    // Cộng phần tử mới vào, trừ phần tử cũ bị rớt ra ngoài
    tempSum = tempSum - arr[i - k] + arr[i];
    maxSum = Math.max(maxSum, tempSum);
  }
  
  return maxSum;
}

console.log(maxSubarraySum([2, 6, 9, 2, 1, 8, 5, 6, 3], 3)); // 19 (9+2+1... wait, 6+9+2 = 17, but 8+5+6 = 19!)
```

:::

---

## 🏗️ Phần 2: System Design — API Rate Limiter

Làm sao giới hạn "10 requests / 1 phút" cho 1 IP? Ta ứng dụng tư duy Sliding Window vào thiết kế hệ thống.

Có 4 thuật toán Rate Limiter phổ biến:

### 2.1. Fixed Window Counter (Dễ nhất, nhưng lỗi)
- Chia thời gian thành các block cố định (Vd: 00:00 - 00:01). Đếm số request. Đầy 10 thì block.
- ❌ **Lỗi biên (Edge case):** IP gửi 10 req vào 00:00:59, và 10 req vào 00:01:01. Hệ thống cho qua hết. Nhưng thực tế trong khoảng 2 giây, IP đó đã gửi 20 req! (Gấp đôi limit).

### 2.2. Sliding Window Log (Chính xác nhất, tốn RAM)
- Mỗi khi IP gọi API, lưu Timestamp vào một Array (trong Redis).
- Khi có request mới: Quét Array, xóa hết các timestamp cũ hơn (Current Time - 1 min). Đếm số lượng timestamp còn lại, nếu < 10 thì cho qua.
- ❌ Nhược điểm: Lưu quá nhiều logs.

### 2.3. Sliding Window Counter (Hybird - Tối ưu)
- Kết hợp cả hai. Chia window thành các bucket nhỏ hơn và nội suy (interpolate) theo % thời gian đã trôi qua ở window hiện tại.
- Đây là cách Cloudflare và các API Gateway lớn thường dùng.

### 2.4. Token Bucket (Phổ biến nhất, Amazon AWS xài)
- Bạn có một cái xô (Bucket) chứa tối đa 10 Token.
- Mỗi phút, hệ thống tự động châm thêm (Refill) 10 token vào xô.
- Mỗi khi có Request, lấy 1 Token ra khỏi xô. Nếu xô rỗng -> Trả về lỗi `429 Too Many Requests`.
- Thuật toán này cho phép "Spike" (Bùng nổ request trong thời gian ngắn) miễn là còn token.

### 2.5. Implement Token Bucket đơn giản với Redis
```lua
-- Lua Script chạy trong Redis (Atomic)
local bucket_key = KEYS[1]
local limit = tonumber(ARGV[1])
local current = redis.call('get', bucket_key)

if current and tonumber(current) >= limit then
    return 0 -- Rejected (429)
else
    redis.call('incr', bucket_key)
    redis.call('expire', bucket_key, 60) -- Reset sau 60s
    return 1 -- Accepted (200)
end
```

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Longest Substring Without Repeating Characters (LeetCode #3 - Medium)
Dùng Kỹ thuật Sliding Window động (Window có thể co giãn kích thước) để tìm chuỗi con dài nhất không có ký tự lặp lại.
:::

::: warning 🎯 Bài tập 2: Minimum Size Subarray Sum (LeetCode #209 - Medium)
Cho mảng số dương và số target. Tìm subarray có độ dài NHỎ NHẤT mà tổng >= target. Nếu không có trả về 0. (Dynamic Sliding Window).
:::

---
## 📋 Checklist Tự đánh giá
- [ ] Nhận diện được các bài toán cần dùng Sliding Window (Thường có chữ "Subarray", "Substring", "Liên tiếp")
- [ ] Hiểu logic biến O(n²) thành O(n) bằng cách cộng thêm số mới và trừ đi số cũ
- [ ] Hiểu cách Token Bucket Rate Limiter hoạt động
- [ ] Biết mã lỗi HTTP trả về khi bị Rate Limit là gì (`429 Too Many Requests`)

**Ngày tiếp theo:** [Day 20: Consistent Hashing →](/dsa/tuan-3/day-20)
