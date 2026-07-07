# Day 25: Dijkstra + A* + Shortest Path

> 💡 **Pattern tuần này**: *"Production = khi mọi thứ có thể fail. Resilience là thiết kế cho failure, không phải chống failure."*

## 🎬 Tình Huống ConnectMe

> *"ConnectMe ra mắt tính năng 'Tìm quán cafe gần bạn bè nhất' (Check-in Location). Mạng lưới đường đi giữa các quán cafe và vị trí user là một đồ thị có trọng số (Weighted Graph - khoảng cách tính bằng mét). Bạn không thể dùng BFS vì BFS chỉ tính số Node (số ngã rẽ), chứ không tính được độ dài thực tế của con đường. Làm sao tìm đường đi ngắn nhất (Shortest Path)?"*

**Tuần này:** Resilience | **Ngày:** 25/30 | **Độ khó:** Hard | **Thời gian:** 40 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Dijkstra Algorithm

### 1.1. Khái niệm cốt lõi

**Bài toán:** Tìm đường đi ngắn nhất từ một điểm bắt đầu (Source) đến TẤT CẢ các điểm còn lại trong đồ thị có trọng số dương.

**Ý tưởng thuật toán Dijkstra (Greedy + Priority Queue):**
1. Gán khoảng cách từ Source đến chính nó = 0. Đến các Node khác = Vô cực (Infinity).
2. Dùng một Min Heap (Priority Queue) để luôn chọn Node có khoảng cách hiện tại NGẮN NHẤT để duyệt tiếp.
3. Từ Node đó, nhìn sang các Node hàng xóm. Nếu "Khoảng cách đến Node hiện tại + Trọng số cạnh" < "Khoảng cách đang lưu của hàng xóm" → Cập nhật lại khoảng cách cho hàng xóm và đẩy hàng xóm vào Min Heap.
4. Lặp lại đến khi Min Heap rỗng.

### 1.2. Code Implementation (Dijkstra)

::: code-group

```python [Python]
import heapq

def dijkstra(graph, start):
    # graph = { 'A': {'B': 1, 'C': 4}, 'B': {'A': 1, 'C': 2, 'D': 5}, ... }
    distances = {node: float('infinity') for node in graph}
    distances[start] = 0
    
    # Priority queue lưu tuples (khoảng_cách_từ_start, node)
    pq = [(0, start)]
    
    while pq:
        current_distance, current_node = heapq.heappop(pq)
        
        # Bỏ qua nếu tìm thấy khoảng cách cũ (đã được update ngắn hơn ở bước khác)
        if current_distance > distances[current_node]:
            continue
            
        for neighbor, weight in graph[current_node].items():
            distance = current_distance + weight
            
            # Nếu tìm thấy đường ngắn hơn
            if distance < distances[neighbor]:
                distances[neighbor] = distance
                heapq.heappush(pq, (distance, neighbor))
                
    return distances

# Test
graph = {
    'Home': {'Cafe_A': 2, 'Cafe_B': 5},
    'Cafe_A': {'Home': 2, 'Cafe_B': 1, 'Office': 6},
    'Cafe_B': {'Home': 5, 'Cafe_A': 1, 'Office': 3},
    'Office': {'Cafe_A': 6, 'Cafe_B': 3}
}

print(dijkstra(graph, 'Home')) 
# {'Home': 0, 'Cafe_A': 2, 'Cafe_B': 3, 'Office': 6}
```
:::

### 1.3. A* Search (Nâng cấp của Dijkstra)

Dijkstra lan tỏa ra mọi hướng (như vết dầu loang). Rất tốn kém nếu bạn chỉ muốn tìm đường đến 1 đích duy nhất (Từ Home đến Office).
**A* (A-Star)** thêm một "Heuristic" (Phép ước lượng). 
- Thay vì chỉ tính: Khoảng cách đã đi.
- A* tính: Khoảng cách đã đi + *Khoảng cách đường chim bay tới đích*.
Nhờ vậy, A* luôn ưu tiên đi về HƯỚNG CỦA ĐÍCH, bỏ qua các hướng đi ngược lại. (Được dùng trong Google Maps và Game AI Pathfinding).

---

## 🏗️ Phần 2: System Design — Routing & Delivery (Grab/Uber)

### 2.1. QuadTree & Geohash (Spatial Indexing)
Làm sao để lấy danh sách các "Quán cafe gần đây" trong bán kính 5km? 
Nếu quét toàn bộ DB tính toán khoảng cách `sqrt(x^2 + y^2)` sẽ sập hệ thống.

**Giải pháp (Geohash / S2 Geometry):**
- Băm bản đồ thế giới thành các ô vuông. Mỗi ô được cấp 1 chuỗi String (Geohash). Ví dụ ô ở Hà Nội là `w3g`. 
- Các ô cạnh nhau sẽ có String giống nhau ở phần đầu (`w3g1`, `w3g2`).
- Trong DB (Redis GEO hoặc Postgres PostGIS), ta chỉ cần query: `LIKE 'w3g%'` là tìm được toàn bộ các địa điểm lân cận với tốc độ O(1) bằng B-Tree Index.

### 2.2. Pre-computation (Tính trước)
Google Maps không chạy Dijkstra realtime cho quãng đường dài (Hà Nội - SG). Đồ thị đường sá quá khủng khiếp.
Họ chia bản đồ thành các khu vực vĩ mô. Tính sẵn (Pre-compute) và Cache đường đi ngắn nhất giữa các trạm trung chuyển (Highway exits). Real-time chỉ chạy Dijkstra từ nhà bạn ra cái Highway exit gần nhất.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Câu hỏi Thiết kế: Bellman-Ford
Thuật toán Dijkstra bị sai nếu đồ thị có **Cạnh mang trọng số âm** (Negative Weights). Tại sao trên bản đồ đường đi không bao giờ có trọng số âm, nhưng trong mô hình tài chính (chuyển đổi tiền tệ Arbitrage) lại có?
:::

::: warning 🎯 Bài tập: Network Delay Time (LeetCode #743 - Medium)
Có `N` nodes mạng. Tín hiệu gửi từ node `K`. Tìm thời gian (ngắn nhất) để TẤT CẢ các nodes nhận được tín hiệu. (Đây chính là bài toán tìm khoảng cách Max trong các đường đi ngắn nhất từ K). Dùng Dijkstra!
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Giải thích tại sao BFS không dùng được cho đồ thị có trọng số
- [ ] Hiểu vai trò của Priority Queue (Min Heap) trong thuật toán Dijkstra
- [ ] Biết A* nhanh hơn Dijkstra thế nào nhờ Heuristic
- [ ] Hiểu nguyên lý Geohash chia bản đồ thành các String có tiền tố giống nhau

**Ngày tiếp theo:** [Day 26: Topological Sort + Job Scheduler →](/dsa/tuan-4/day-26)
