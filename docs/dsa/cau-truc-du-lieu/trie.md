# Trie (Prefix Tree - Cây Tiền Tố)

> 💡 **Khái niệm**: Trie là một dạng cây đặc biệt (N-ary Tree) cực kỳ tối ưu cho việc lưu trữ và tìm kiếm các **Chuỗi (Strings)**. Trie tiết kiệm bộ nhớ đáng kinh ngạc nhờ việc chia sẻ các tiền tố (prefix) chung.

*(Lưu ý: Nội dung này mở rộng từ [Day 4: Trie + User Search Autocomplete](/dsa/tuan-1/day-4) trong Lộ trình 30 ngày).*

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Cuốn từ điển. Bạn muốn tra từ "apple". Bạn lật trang đầu tiên chữ 'a', rồi tìm đến phần có 'p', rồi 'p', 'l', 'e'. Bạn không cần phải đọc toàn bộ các từ bắt đầu bằng 'b' hay 'c'. 

### Cấu trúc:
Thay vì lưu `["car", "cat", "cart"]` thành 3 chuỗi riêng rẽ, Trie chỉ tạo ra 1 nhánh cho chữ `c`, 1 nhánh chữ `a`. Sau đó mới tẻ ra `r` và `t`. 

```
       (root)
         |
        (c)
         |
        (a)
       /   \
     (r)   (t)* -> Lá báo hiệu từ "cat"
      |
     (t)* -> Lá báo hiệu từ "cart"
```
*(Dấu `*` báo hiệu `isEndOfWord = true`)*

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Insert Word | **O(M)** | M là độ dài của chuỗi (string length). Nhanh hơn Hash Map nếu tính cả thời gian chạy hash function dài ngoằng. |
| Search Exact Word | **O(M)** | Chỉ duyệt qua M ký tự. |
| Search Prefix | **O(M)** | Kiểm tra xem có từ nào bắt đầu bằng chữ "ca" không. Rất nhanh! |

---

## 2. Ứng dụng trong ConnectMe & System

- **Search Autocomplete (Gợi ý tìm kiếm):** Google Search Box, ô search bạn bè @mentions của ConnectMe. Khi user gõ "Nguy", Trie trả về lập tức "Nguyễn", "Nguyệt"...
- **Spell Checker (Kiểm tra chính tả):** Microsoft Word check xem từ bạn gõ có nằm trong từ điển (Trie) không.
- **IP Routing (Tra cứu IP):** Thuật toán *Longest Prefix Matching* dùng Trie để router mạng định tuyến đường truyền Internet gói tin nhanh nhất.
- **Trò chơi Boggle / Word Games:** Giải các bài toán tìm từ trong ma trận chữ cái.

---

## 3. Code Implementation

::: code-group

```javascript [JavaScript]
class TrieNode {
  constructor() {
    this.children = {}; // Hash map lưu các ký tự con: { 'a': Node, 'b': Node }
    this.isEndOfWord = false; // Cờ đánh dấu điểm kết thúc của một từ
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  // Thêm một từ vào Trie - O(M)
  insert(word) {
    let current = this.root;
    for (let char of word) {
      // Nếu chưa có nhánh cho chữ này, tạo nhánh mới
      if (!current.children[char]) {
        current.children[char] = new TrieNode();
      }
      current = current.children[char];
    }
    // Gắn cờ kết thúc ở ký tự cuối cùng
    current.isEndOfWord = true;
  }

  // Tìm kiếm chính xác một từ - O(M)
  search(word) {
    let current = this.root;
    for (let char of word) {
      if (!current.children[char]) {
        return false;
      }
      current = current.children[char];
    }
    return current.isEndOfWord; // Phải là cờ true mới được tính là "Từ"
  }

  // Tìm xem có từ nào BẮT ĐẦU bằng đoạn prefix này không - O(M)
  startsWith(prefix) {
    let current = this.root;
    for (let char of prefix) {
      if (!current.children[char]) {
        return false;
      }
      current = current.children[char];
    }
    return true; // Chỉ cần đường dẫn tồn tại, không quan trọng isEndOfWord
  }
}

// Test
const trie = new Trie();
trie.insert("apple");
console.log(trie.search("apple"));   // true
console.log(trie.search("app"));     // false (Đường dẫn có, nhưng chưa endOfWord)
console.log(trie.startsWith("app")); // true
trie.insert("app");
console.log(trie.search("app"));     // true (Bây giờ đã trở thành từ)
```
:::

## 4. Best Practices & Cạm Bẫy
- **Vấn đề bộ nhớ:** Nhược điểm duy nhất của Trie là **Memory Overhead**. Nếu bạn có ít từ nhưng các từ hoàn toàn khác nhau (không chia sẻ tiền tố chung), Trie sinh ra quá nhiều Object `TrieNode` rỗng, tốn RAM hơn cả Hash Map.
- Để nén bộ nhớ cho Trie, các Hệ thống lớn sử dụng **Radix Tree (Patricia Trie)** - Gộp các nhánh dài không phân nhánh (ví dụ nhánh `a->p->p->l->e`) thành 1 Node chứa luôn chuỗi `"apple"`.
