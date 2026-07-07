# DSA Trong Frontend (React/Vue/Angular)

> 💡 **Khái niệm**: Trái với định kiến "Frontend chỉ là chia khung, đổ màu", các ứng dụng Web hiện đại (Single Page Applications) chính là một phần mềm thực thụ chạy trên trình duyệt. Việc áp dụng đúng Cấu trúc dữ liệu và Thuật toán (DSA) ở Frontend quyết định trực tiếp đến **FPS (Frame per second)** và trải nghiệm mượt mà của người dùng.

## 1. Ứng dụng Cấu trúc dữ liệu cơ bản

### Mảng (Array) và Object (Hash Map)
Đây là "bánh mì và bơ" của Frontend Developer.
- **Vấn đề:** Khi bạn nhận một cục Data `users` 10,000 người từ API, và bạn cần render ra bảng (Table). Nếu bạn dùng `Array.find()` (O(N)) mỗi khi user click vào một người để lấy chi tiết, giao diện sẽ bị lag nhẹ.
- **Giải pháp:** Áp dụng **Data Normalization (Chuẩn hóa dữ liệu)** bằng Hash Map.
```javascript
// Thay vì lưu dạng Array
const usersArray = [{id: 1, name: "A"}, {id: 2, name: "B"}];

// Redux/Zustand thường chuẩn hóa thành Hash Map (O(1) Access)
const usersMap = {
  1: {id: 1, name: "A"},
  2: {id: 2, name: "B"}
};
// Lấy data O(1): const selectedUser = usersMap[userId];
```

### Stack và Queue
- **Stack (LIFO):** 
  - Quản lý Lịch sử điều hướng (Router History - Nút Back/Forward).
  - Tính năng Undo/Redo trong các app Editor (Figma clone, Google Docs).
  - Quản lý thứ tự hiển thị Z-Index của Modals/Drawers (Cái nào mở sau thì phải đè lên trên cái mở trước, đóng thì đóng cái trên cùng trước).
- **Queue (FIFO):**
  - Hệ thống Toast Notification (Thông báo góc màn hình). Nếu có 10 thông báo tới cùng lúc, phải cho vào Queue để hiển thị lần lượt từng cái.
  - Hàng đợi Upload ảnh (Chỉ cho phép upload tối đa 3 ảnh cùng lúc, các ảnh khác phải xếp hàng).

---

## 2. Các Cấu Trúc Phức Tạp (Tree & Graph)

### Cây (Tree)
Frontend chính là thế giới của Cây.
- **DOM Tree:** Toàn bộ HTML bạn viết đều được trình duyệt biên dịch thành một Document Object Model (DOM) dạng Tree. Thao tác trên DOM (QuerySelector) thực chất là Duyệt cây (Tree Traversal).
- **Virtual DOM (React):** React tạo ra một bản nháp của DOM Tree trong RAM (Virtual DOM). Khi State thay đổi, React so sánh (Diffing Algorithm) cây cũ và cây mới để tìm ra sự khác biệt, nhờ vậy chỉ render lại đúng nơi cần thiết. Thuật toán Diffing này dựa trên **O(N) Heuristic Tree Comparison**.
- **Nested Components:** Hệ thống Comment lồng nhau, Sidebar Menu đa cấp (Accordion) được quản lý state bằng cấu trúc N-ary Tree.

### Đồ thị (Graph)
- **Dependency Graph:** Công cụ Bundler như Webpack/Vite quét mã nguồn của bạn: `A import B, B import C`. Nó dựng lên một đồ thị, dùng **Topological Sort** để biết phải build file nào trước, gom file nào lại với nhau để tạo ra file `.js` tối ưu nhất.
- **State Management (Recoil/Jotai):** Các thư viện này quản lý state dưới dạng **Directed Acyclic Graph (DAG)**. Khi State A đổi, nó biết chính xác Derived State B và C nào phụ thuộc vào A để cập nhật.

---

## 3. Thuật toán Thường Dùng

- **Debounce & Throttling:** (Ứng dụng của Rate Limiting). Bắt buộc phải có trong ô Search Autocomplete. Đừng gọi API mỗi khi user gõ 1 ký tự, hãy đợi họ ngừng gõ 300ms rồi mới gọi (Debounce).
- **Binary Search:** 
  - Khi bạn code Virtual List (Chỉ render 20 item hiển thị trên màn hình dù mảng có 1 triệu item để chống lag). Khi user cuộn chuột (scroll), làm sao biết vị trí cuộn này ứng với item index số mấy? -> Dùng Binary Search tìm trong mảng chiều cao các item.
- **Sliding Window:** Thuật toán đứng sau các thư viện xử lý hình ảnh, Carousel 3D (Tính toán vị trí của các khung hình trượt ngang).
- **LCS (Longest Common Subsequence):** Thuật toán Diffing so sánh sự khác nhau để render màu sắc Text Edit (như trong Github PR viewer).

## 4. Tóm tắt
Frontend Developer giỏi không phải là người chỉ biết viết CSS đẹp. Đó là người biết khi nào nên dùng `Map` thay cho `Array`, biết áp dụng `Debounce`, thiết kế `Virtual DOM/List` để ứng dụng có thể mượt mà ở mức **60 FPS** dù phải gánh hàng MB dữ liệu.
