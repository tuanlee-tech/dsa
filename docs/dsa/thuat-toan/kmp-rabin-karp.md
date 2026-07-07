# KMP / Rabin-Karp (Thuật Toán Chuỗi)

> 💡 **Khái niệm**: Bài toán muôn thuở: "Cho một văn bản dài (Text), làm sao để tìm xem một chuỗi con (Pattern) có xuất hiện trong đó không?". Các thuật toán KMP và Rabin-Karp sinh ra để xử lý bài toán này ở tốc độ ánh sáng `O(N)`, thay vì cách quét vòng lặp ngây thơ tốn `O(N * M)`.

*(Nội dung này mở rộng từ [Day 15: KMP & Spam Filter](/dsa/tuan-3/day-15)).*

## 1. Tại sao không dùng Brute-Force (Quét trâu bò)?

Cách ngây thơ nhất (indexOf ngầm định đôi khi vẫn dùng): 
So sánh chuỗi `Pattern` (M ký tự) với chuỗi `Text` (N ký tự). Trượt qua từng vị trí.
- Nếu Text = `AAAAAB`, Pattern = `AAB`.
- So `AAA` với `AAB` (Khác ở ký tự 3). Lùi lại 1 bước, so tiếp.
- Việc Lùi Lại (Backtracking) liên tục làm tốc độ rơi xuống **O(N * M)**. Với file văn bản 1GB, nó có thể treo máy.

---

## 2. Knuth-Morris-Pratt (KMP)

Thuật toán KMP nói rằng: "Khi bạn so sánh thất bại, tại sao phải lùi lại từ đầu? Hãy **Tận dụng những gì đã trùng khớp** để nhảy cóc đi xa hơn".

**Bí kíp của KMP: Mảng LPS (Longest Prefix Suffix)**
Trước khi tìm kiếm, KMP phân tích chuỗi Pattern và lập một bảng tên là LPS. Bảng này đánh dấu xem có những đoạn Tiền tố (Prefix) nào lặp lại ở Hậu tố (Suffix) không. Khi so sánh thất bại, KMP nhìn vào bảng LPS để biết nên lùi con trỏ Pattern về đâu mà không bao giờ phải lùi con trỏ của Text.
- **Tốc độ:** `O(N + M)` - Rất nhanh!

```javascript [JavaScript (KMP LPS Building - Core Logic)]
function buildLPS(pattern) {
  let lps = new Array(pattern.length).fill(0);
  let len = 0; // Độ dài của prefix-suffix chung dài nhất
  let i = 1;
  
  while (i < pattern.length) {
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      i++;
    } else {
      if (len !== 0) {
        len = lps[len - 1]; // Lùi len lại dựa vào bảng LPS
      } else {
        lps[i] = 0;
        i++;
      }
    }
  }
  return lps;
}
```

---

## 3. Rabin-Karp Algorithm (Siêu Nhẹ)

Rabin-Karp đi theo một hướng hoàn toàn khác, cực kỳ tư duy và mang tính System Design cao: **Dùng Hash (Băm)**.

**Ý tưởng Rabin-Karp:**
- Dùng một hàm Hash biến chuỗi Pattern thành 1 số (Vd: `hash("AAB") = 123`).
- Quét qua Text bằng một **Cửa sổ trượt (Sliding Window)** kích thước M.
- Ở mỗi cửa sổ, tính Hash của chuỗi con trong Text. Nếu Hash này BẰNG `123`, ta mới so sánh chuỗi chữ xem có thật sự bằng không (để tránh Hash Collision).

**Điểm yếu:** Nếu tính Hash lại từ đầu cho mỗi cửa sổ thì thuật toán vẫn là `O(N * M)`.
**Sức mạnh:** Rabin-Karp dùng **Rolling Hash (Hash Cuộn)**. 
Ví dụ: Có Hash của `[A, B, C]`. Khi cửa sổ trượt sang `[B, C, D]`. Ta chỉ việc lấy Hash cũ, trừ đi giá trị chữ `A`, cộng thêm giá trị chữ `D` (Chỉ bằng vài phép toán `+ - * /` O(1)).
Nhờ Rolling Hash, tốc độ nhảy vọt lên **O(N + M)**.

---

## 4. Ứng dụng trong ConnectMe & System

- **Hệ thống Lọc từ cấm (Spam/Profanity Filter):** ConnectMe dùng KMP hoặc thuật toán nâng cao hơn (Aho-Corasick) để scan 1 bài viết dài ngoằng xem có chứa danh sách hàng ngàn từ tục tĩu hay không chỉ trong 1 mili-giây.
- **Tìm kiếm sinh học (Bioinformatics):** Tìm chuỗi ADN (`ACCGTA...`) trong bộ gen người.
- **Phát hiện đạo văn (Plagiarism Detection):** Rabin-Karp với Rolling Hash (biến thể MinHash) được ứng dụng siêu nhiều trong việc tìm ra các bài viết copy paste sửa vài chữ.
- **Text Editor (Ctrl + F):** Các IDE lớn như VSCode dùng Boyer-Moore (Một thuật toán chuỗi khác) kết hợp KMP để làm tính năng Find in File siêu tốc.

---

## 5. Tóm tắt nhanh khi đi Phỏng vấn
- Khi đối mặt bài toán String Matching (Tìm chuỗi trong chuỗi), hãy code ngây thơ trước `O(N*M)`.
- Sau đó đề cập: *"Ta có thể tối ưu thành O(N+M) bằng KMP hoặc Rabin-Karp"*. 
- Hiếm có người phỏng vấn nào bắt bạn phải code chay KMP trên bảng trắng vì mảng LPS rất dễ viết nhầm cắn vào lưỡi. Nhưng nếu bạn code mượt mà Rolling Hash của Rabin-Karp, bạn sẽ được điểm 10 tuyệt đối.
