# Data Flow Design

```
Frontend → API Gateway → Load Balancer → Microservices → Database → Cache
   ↑______________________________________________________________↓
                    (Response + Cache invalidation)
```
