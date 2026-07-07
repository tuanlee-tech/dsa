# A* (A-Star) Algorithm

> 💡 **Khái niệm**: A* (Đọc là A-Star) là phiên bản tiến hóa của thuật toán Dijkstra. Nếu Dijkstra bị mù (lan tỏa mù quáng mọi hướng), thì A* được trang bị một "chiếc la bàn" (Hàm Heuristic) giúp nó **nhắm thẳng về phía Đích**. 

*(Nội dung này mở rộng từ [Day 25: Dijkstra & A-Star](/dsa/tuan-4/day-25)).*

## 1. Khái niệm cốt lõi

**Tại sao Dijkstra bị phế trong Game / Bản đồ?**
Bạn đang chơi game chiến thuật (Age of Empires). Bạn click chuột cho nhân vật đi từ góc Trái-Dưới lên góc Phải-Trên. 
Nếu dùng Dijkstra, thuật toán sẽ đi dò xét mọi ô đất, kể cả góc Trái-Trên hay Phải-Dưới. Nó quét toàn bộ Map gây giật lag (Spike) khung hình game. Rất lãng phí tài nguyên!

**Cách A* tối ưu (Sức mạnh của Heuristic):**
A* sử dụng một công thức kỳ diệu để xếp hạng độ ưu tiên cho các nước đi trong Priority Queue:

$$ f(n) = g(n) + h(n) $$

- `g(n)`: Giống Dijkstra. Là chi phí THỰC TẾ đi từ vị trí Start tới ô `n`. (Ví dụ: Đã tốn 5 lít xăng).
- `h(n)`: **Hàm Heuristic**. Là chi phí ƯỚC TÍNH (Đo bằng chim bay) từ ô `n` tới đích đến. (Ví dụ: Nhìn trên bản đồ thấy còn cách đích 10km đường chim bay).
- `f(n)`: Là điểm ưu tiên của ô `n`. Ô nào có `f(n)` nhỏ nhất (Tổng chi phí dự kiến rẻ nhất) sẽ được đi khám phá trước.

**Kết quả:** Nhờ `h(n)`, A* sẽ ưu tiên bám sát đường thẳng hướng về đích. Chỉ khi gặp vật cản (Đồi núi, tường thành), nó mới miễn cưỡng đi vòng. 

### Big O Analysis
Thời gian của A* phụ thuộc hoàn toàn vào Hàm Heuristic `h(n)`.
- Nếu `h(n) = 0`: A* biến thành Dijkstra. (Quét vòng tròn).
- Nếu `h(n)` chính xác tuyệt đối: A* đi một đường thẳng 1 mạch tới đích O(L) (L là chiều dài con đường). Không bị lãng phí.
- Nếu `h(n)` đánh giá quá cao khoảng cách thực: A* có thể tìm ra đường đi, nhưng chưa chắc là con đường Ngắn Nhất.

---

## 2. Các hàm Heuristic phổ biến

Tùy vào thể loại bản đồ, chúng ta chọn Heuristic phù hợp:
1. **Khoảng cách Manhattan (Lưới vuông 4 hướng):** Dành cho bản đồ bàn cờ, Pacman (Chỉ đi lên, xuống, trái, phải). `h = abs(x1 - x2) + abs(y1 - y2)`
2. **Khoảng cách Diagonal / Chebyshev (Lưới vuông 8 hướng):** Dành cho game cho phép đi chéo. `h = max(abs(x1 - x2), abs(y1 - y2))`
3. **Khoảng cách Euclidean (Không gian tự do):** Cực kỳ chuẩn xác nhưng tính toán hàm căn bậc hai (sqrt) gây tốn CPU. `h = sqrt((x1 - x2)^2 + (y1 - y2)^2)`

---

## 3. Ứng dụng trong ConnectMe & System

Trong một Web App như ConnectMe, A* hầu như không được sử dụng ở mảng Backend/API. Nó là "Chúa tể" của các mảng sau:
- **Game Development (AI Pathfinding):** Dẫn đường cho NPC, quái vật trong game (Ví dụ: Game MOBA Liên Minh Huyền Thoại, nhân vật tự tìm đường lách qua lính để đi).
- **Robotics (Robot dò đường):** Xe tự hành (Tesla Autopilot), robot hút bụi, drone giao hàng tính toán đường vòng qua chướng ngại vật.
- **Natural Language Processing (NLP):** Parsing câu phức tạp (Viterbi A* search).

---

## 4. Code Implementation (Ý tưởng cốt lõi)

Mã nguồn A* thực chất là Dijkstra, chỉ sửa đúng cái tiêu chí xếp hạng của `PriorityQueue`.

```javascript [JavaScript (Pseudo Code)]
function AStar(start, goal) {
  // Queue ưu tiên phần tử có fScore thấp nhất
  let openSet = new PriorityQueue((a, b) => a.fScore - b.fScore);
  
  // start_node có gScore = 0
  start.gScore = 0;
  // fScore = gScore(0) + heuristic (Khoảng cách từ start -> goal)
  start.fScore = heuristic(start, goal);
  
  openSet.enqueue(start);
  
  let cameFrom = {}; // Để truy vết kết quả
  
  while (!openSet.isEmpty()) {
    let current = openSet.dequeue();
    
    // Nếu bốc trúng cục đích -> Đã tìm ra đường ngắn nhất!
    if (current === goal) {
      return reconstructPath(cameFrom, current);
    }
    
    for (let neighbor of getNeighbors(current)) {
      // Tính gScore tạm nếu đi qua đường này
      let tentative_gScore = current.gScore + distance(current, neighbor);
      
      // Nếu rẻ hơn kỉ lục cũ của neighbor
      if (tentative_gScore < neighbor.gScore) {
        cameFrom[neighbor] = current; // Cập nhật đường đi
        neighbor.gScore = tentative_gScore;
        
        // Sức mạnh của A* nằm ở chỗ cộng thêm h(n)
        neighbor.fScore = neighbor.gScore + heuristic(neighbor, goal);
        
        if (!openSet.contains(neighbor)) {
          openSet.enqueue(neighbor);
        }
      }
    }
  }
  
  return "Không tìm thấy đường";
}
```

## 5. Mở rộng phỏng vấn
- Câu hỏi: "A* có luôn luôn tìm được đường ngắn nhất không?"
- Trả lời: **Có, NẾU VÀ CHỈ NẾU** hàm Heuristic là *Admissible* (Không bao giờ ước tính quá khoảng cách thực tế) và *Consistent*.
- Nếu A* tốn quá nhiều RAM cho bài toán siêu rộng (Lưới 10 triệu ô), hãy đề cập đến **IDA* (Iterative Deepening A*)** - kết hợp DFS với A* để tiết kiệm bộ nhớ đỉnh cao.
