# Suffix Array & Suffix Tree (Cây Hậu Tố)

> 💡 **Khái niệm**: Nếu thuật toán KMP / Rabin-Karp là việc bạn "Cầm 1 Từ khóa đi dò khắp Cuốn sách", thì Suffix Array/Tree là việc bạn **"Phân tích Cuốn sách trước, tạo thành Bảng Mục Lục"**. Nhờ vậy, sau này ai đưa từ khóa nào, bạn cũng tra ra ngay lập tức với tốc độ O(M).

*(Nội dung này mở rộng từ hệ thống [Inverted Index](/dsa/tuan-3/day-16) và Search Engine).*

## 1. Tại sao cần Suffix Tree?

**Bài toán:** Chuỗi `T` dài 10 triệu ký tự (Một cuốn sách). Có 100,000 người dùng liên tục gõ các từ khóa `P` (dài 5 ký tự) để tìm kiếm trong sách.
- Nếu dùng KMP: Mỗi lần tìm kiếm tốn `O(10,000,000 + 5)`. Với 100,000 lượt search, Server sẽ sập.
- Nếu dùng **Suffix Tree**: Ta tốn 1 lần tiền xử lý cuốn sách. Sau đó, mỗi lần tìm `P` chỉ tốn `O(5)` (Độ dài từ khóa). Server chạy nhẹ tênh!

## 2. Suffix là gì?

Cho chuỗi `S = "banana"`. Các hậu tố (Suffix) của `S` lần lượt là:
1. `banana`
2. `anana`
3. `nana`
4. `ana`
5. `na`
6. `a`

### Suffix Tree
Nếu ta đem TẤT CẢ các hậu tố này, nhét vào một cây **Trie** (Cây tiền tố đã học ở phần trước). Cái cây đó được gọi là **Suffix Tree**.
- Khuyết điểm: Xây dựng Suffix Tree cực kỳ khó code (Thuật toán Ukkonen tốn vài trăm dòng code phức tạp) và nó tốn quá nhiều RAM.

### Suffix Array (Phiên bản "Bình dân" của Suffix Tree)
Thay vì tạo cái Cây lằng nhằng, ta lấy mảng 6 cái Suffix ở trên, đem **Sắp xếp theo thứ tự Alpha-B (A-Z)**.
Kết quả mảng Suffix Array (SA):
0. `a` (Index gốc: 5)
1. `ana` (Index gốc: 3)
2. `anana` (Index gốc: 1)
3. `banana` (Index gốc: 0)
4. `na` (Index gốc: 4)
5. `nana` (Index gốc: 2)

=> Mảng SA: `[5, 3, 1, 0, 4, 2]`

## 3. Ứng dụng trong System Design

- **Search Engine (ElasticSearch/Solr):** Suffix Array là một biến thể ngầm của Inverted Index, dùng cho các chức năng Wildcard Search (Tìm `*ana*`).
- **Data Compression (Nén dữ liệu):** Thuật toán nén BWT (Burrows-Wheeler Transform) đằng sau định dạng nén `.bz2` sử dụng Suffix Array để gom các ký tự giống nhau lại gần nhau.
- **Bioinformatics:** Lại là Phân tích Gen! Tìm chuỗi DNA dài nhất lặp lại trong 1 tỷ chuỗi (Longest Repeated Substring) giải quyết siêu nhanh bằng Suffix Array + LCP Array.

---

## 4. Code Implementation (Suffix Array ngây thơ)

Dưới đây là cách tạo Suffix Array đơn giản nhất `O(N^2 log N)` bằng hàm `sort()` có sẵn. *(Trong thực tế thi đấu, người ta dùng thuật toán Radix Sort để nén thời gian tạo mảng xuống `O(N)` hoặc `O(N log N)`)*.

::: code-group

```javascript [JavaScript (Tạo và Tìm Kiếm bằng Suffix Array)]
// 1. Hàm tạo Suffix Array ngây thơ
function buildSuffixArray(text) {
  const suffixes = [];
  
  for (let i = 0; i < text.length; i++) {
    // Tạo mảng object lưu Suffix và Index gốc
    suffixes.push({
      index: i,
      suffix: text.substring(i)
    });
  }
  
  // Sắp xếp các Suffix theo Alphabet
  suffixes.sort((a, b) => a.suffix.localeCompare(b.suffix));
  
  // Chỉ lấy mảng các Index gốc
  return suffixes.map(item => item.index);
}

const text = "banana";
const sa = buildSuffixArray(text);
console.log("Suffix Array:", sa); // [5, 3, 1, 0, 4, 2]

// 2. TÌM KIẾM TỪ KHÓA BẰNG BINARY SEARCH (O(M log N))
// Vì các Suffix đã được sắp xếp A-Z, ta dùng Binary Search để tìm từ khóa!
function searchInSuffixArray(text, sa, pattern) {
  let left = 0;
  let right = sa.length - 1;
  const m = pattern.length;
  
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    // Lấy chuỗi con trên Text bắt đầu từ vị trí sa[mid], độ dài M
    let suffixPrefix = text.substring(sa[mid], sa[mid] + m);
    
    if (pattern === suffixPrefix) {
      return sa[mid]; // Tìm thấy Pattern xuất hiện ở index này!
    }
    
    if (pattern < suffixPrefix) {
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
  return -1; // Not found
}

console.log("Tìm 'nan':", searchInSuffixArray(text, sa, "nan")); // 2
```
:::

## 5. Kết luận
- Đừng cố gắng code Suffix Tree trong vòng phỏng vấn 45 phút, khả năng "gãy" rất cao. 
- Hãy chọn **Suffix Array** kết hợp **Binary Search**. Nó thể hiện bạn hiểu sâu về cấu trúc dữ liệu, và đoạn code chia để trị Binary Search trên mảng Suffix chắc chắn sẽ làm Interviewer hài lòng.
