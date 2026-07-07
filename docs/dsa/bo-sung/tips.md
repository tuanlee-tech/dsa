# Tips Thực Tế Khi Phỏng Vấn (Whiteboarding & Coding)

> 💡 **Khái niệm**: Vượt qua vòng phỏng vấn Technical không chỉ phụ thuộc vào việc bạn code chạy đúng hay không. Nó là một bài kiểm tra toàn diện về **Kỹ năng Giao tiếp (Communication), Xử lý Vấn đề (Problem Solving)** và **Khả năng làm việc dưới áp lực**.

## 1. Phương Pháp 5 Bước Giải Quyết Bài Tập

Đừng bao giờ nhảy vào code ngay lập tức khi vừa nghe xong đề! Interviewer (Người phỏng vấn) sẽ đánh trượt bạn vì tính vội vàng. Hãy làm theo 5 bước (REACT Algorithm):

### Bước 1: Repeat (Nhắc lại đề bài)
- Nghe xong, hãy tóm tắt lại đề bài bằng lời của bạn để chắc chắn bạn không hiểu sai ý.
- *"Theo em hiểu, đề bài yêu cầu tìm tổng 2 số bằng target trong 1 mảng chưa sắp xếp. Mảng có thể chứa số âm, đúng không ạ?"*

### Bước 2: Edge Cases (Góc khuất / Trường hợp ngoại lệ)
- Đặt câu hỏi về các trường hợp đặc biệt. Điều này chứng tỏ bạn là người code cẩn thận, lường trước được Bug.
- *"Mảng có thể rỗng không anh?"*
- *"Có thể có nhiều đáp án không, hay đảm bảo luôn có đúng 1 đáp án?"*
- *"Dữ liệu số có lớn đến mức gây tràn biến (Overflow) không?"*

### Bước 3: Approach (Đưa ra hướng giải quyết)
- Bắt đầu với cách dở nhất (**Brute-force / Trâu bò**): *"Cách đơn giản nhất là dùng 2 vòng lặp O(N^2) để thử từng cặp số"*.
- Ngay lập tức tối ưu nó: *"Tuy nhiên, để giảm thời gian xuống O(N), em sẽ dùng Hash Map lưu lại các số đã gặp..."*
- Chốt lại Big O cho người phỏng vấn nghe: *"Cách này tốn O(N) Thời gian và O(N) Không gian bộ nhớ. Anh thấy hướng này ổn để bắt đầu code chưa?"*

### Bước 4: Code (Viết Code)
- Code rõ ràng, đặt tên biến có nghĩa (Không đặt `x, y, z`, hãy đặt `left, right, currentSum`).
- **Nghĩ Thành Tiếng (Think Out Loud):** Vừa viết vừa lẩm bẩm giải thích bạn đang làm gì. Sự im lặng là kẻ thù số 1 trong phòng phỏng vấn.

### Bước 5: Test (Chạy thử tay)
- Đừng vội bấm nút "Run Code" hay nói "Em xong rồi".
- Hãy tự lấy một Test Case (Ví dụ `[3, 2, 4], target = 6`) và chạy bằng miệng xuyên qua từng dòng code của bạn. Nếu có bug, bạn tự phát hiện ra sẽ được đánh giá cao hơn là để máy tính báo đỏ.

---

## 2. Bí Kíp Xử Lý Khi "Bí Ý Tưởng" (Stuck)

Phòng phỏng vấn rất ngộp ngạt. Bạn gặp 1 bài chưa từng làm và đầu óc trống rỗng. Hãy thử các mẹo sau:

1. **Lùi lại 1 bước, vẽ Hình/Ví dụ ra bảng:** 90% các bài khó sẽ lộ ra quy luật (Pattern) khi bạn vẽ tay 3-4 ví dụ trên bảng trắng.
2. **Loại trừ Big O:** Nếu đề bài yêu cầu O(log N) -> Chắc chắn 100% là Binary Search hoặc Heap. Nếu đề bài yêu cầu O(N) -> Thường là Two Pointers, Hash Map, hoặc Monotonic Stack.
3. **Mạnh dạn xin Gợi ý (Hint):** Người phỏng vấn là đồng nghiệp tương lai của bạn. Họ được training để giúp bạn. Việc bạn mắc kẹt 20 phút mà không dám mở miệng sẽ bị đánh giá là "Kém giao tiếp / Cố chấp". Hãy nói: *"Em đang bị kẹt ở đoạn tối ưu mảng này, không biết anh có thể cho em một gợi ý nhỏ để đi tiếp không?"*. (Bạn chỉ bị trừ 1 ít điểm, nhưng vẫn có cơ hội Pass).

---

## 3. Tâm Lý Khi Đi Phỏng Vấn (Mindset)

- **Bạn và Interviewer cùng phe:** Hãy coi buổi phỏng vấn như một buổi **Pair-Programming** (Lập trình cặp) giữa 2 đồng nghiệp đang giải quyết 1 bug khó của công ty. Đừng coi họ là giám khảo chấm thi.
- **Sẵn sàng chấp nhận sai lầm:** Nếu bạn code sai, Interviewer chỉ ra lỗi. Đừng tự ái biện minh. Hãy cười và nói *"À đúng rồi, cảm ơn anh đã chỉ ra, em quên mất trường hợp mảng rỗng, em sửa ngay đây"*. Họ thích những người biết tiếp thu (Coachability).
- **Trình bày rõ ràng về Trade-offs:** Nếu bạn giải xong, hãy chủ động nói *"Cách của em chạy rất nhanh O(N), nhưng nó ăn quá nhiều RAM O(N). Nếu công ty mình cần tiết kiệm RAM trên Mobile, em có thể sửa lại code bằng Two Pointers để tốn O(1) RAM nhưng hi sinh tốc độ O(N log N) ạ"*. -> **Câu nói này đáng giá ngàn vàng (Senior Level).**
