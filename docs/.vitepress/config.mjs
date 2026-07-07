import { defineConfig } from 'vitepress'
const isProd = process.env.NODE_ENV === 'production';
const repo = 'nextjs';
export const base = isProd ? `/${repo}/` : '/';
export default defineConfig({
  title: "DSA Mastery",
  description: "Khóa học DSA và System Design từ Zero",
  base: base,
  lang: 'vi-VN',
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${base}favicon.png` }],
    ['meta', { property: 'og:image', content: `${base}og-image.png` }],
  ],
  themeConfig: {
    nav: [
      { text: 'Trang chủ', link: '/' },
      { text: 'Khóa học DSA', link: '/dsa/' }
    ],
    sidebar: {
      '/dsa/': [
        {
          "text": "📚 GIÁO TRÌNH: DSA + SYSTEM DESIGN TỪ ZERO",
          "collapsed": false,
          "items": [
            {
              "text": "Giới thiệu khóa học",
              "link": "/dsa/"
            },
            {
              "text": "Lộ trình 30 ngày",
              "link": "/dsa/lo-trinh"
            },
            {
              "text": "Nguồn học tập",
              "link": "/dsa/nguon-hoc"
            }
          ]
        },
        {
          "text": "📐 Nền Tảng",
          "collapsed": true,
          "items": [
            {
              "text": "Design System",
              "link": "/dsa/nen-tang/design-system"
            },
            {
              "text": "State Management",
              "link": "/dsa/nen-tang/state-management"
            },
            {
              "text": "API Design",
              "link": "/dsa/nen-tang/api-design"
            },
            {
              "text": "Data Flow",
              "link": "/dsa/nen-tang/data-flow"
            }
          ]
        },
        {
          "text": "📦 Cấu Trúc Dữ Liệu",
          "collapsed": true,
          "items": [
            {
              "text": "Cơ Bản (Bắt buộc)",
              "collapsed": true,
              "items": [
                {
                  "text": "Array / List",
                  "link": "/dsa/cau-truc-du-lieu/array-list"
                },
                {
                  "text": "Hash Map / Object / Dictionary",
                  "link": "/dsa/cau-truc-du-lieu/hash-map"
                },
                {
                  "text": "Set",
                  "link": "/dsa/cau-truc-du-lieu/set"
                },
                {
                  "text": "Stack",
                  "link": "/dsa/cau-truc-du-lieu/stack"
                },
                {
                  "text": "Queue",
                  "link": "/dsa/cau-truc-du-lieu/queue"
                },
                {
                  "text": "Linked List",
                  "link": "/dsa/cau-truc-du-lieu/linked-list"
                }
              ]
            },
            {
              "text": "Nâng Cao (Quan trọng)",
              "collapsed": true,
              "items": [
                {
                  "text": "Tree",
                  "link": "/dsa/cau-truc-du-lieu/tree"
                },
                {
                  "text": "Binary Search Tree (BST)",
                  "link": "/dsa/cau-truc-du-lieu/bst"
                },
                {
                  "text": "Heap / Priority Queue",
                  "link": "/dsa/cau-truc-du-lieu/heap"
                },
                {
                  "text": "Trie (Prefix Tree)",
                  "link": "/dsa/cau-truc-du-lieu/trie"
                },
                {
                  "text": "Graph",
                  "link": "/dsa/cau-truc-du-lieu/graph"
                },
                {
                  "text": "Disjoint Set (Union-Find)",
                  "link": "/dsa/cau-truc-du-lieu/union-find"
                }
              ]
            },
            {
              "text": "Cache & Memory",
              "collapsed": true,
              "items": [
                {
                  "text": "LRU Cache",
                  "link": "/dsa/cau-truc-du-lieu/lru-cache"
                },
                {
                  "text": "LFU Cache",
                  "link": "/dsa/cau-truc-du-lieu/lfu-cache"
                }
              ]
            }
          ]
        },
        {
          "text": "⚡ Thuật Toán",
          "collapsed": true,
          "items": [
            {
              "text": "Tìm Kiếm",
              "collapsed": true,
              "items": [
                {
                  "text": "Linear Search",
                  "link": "/dsa/thuat-toan/linear-search"
                },
                {
                  "text": "Binary Search",
                  "link": "/dsa/thuat-toan/binary-search"
                },
                {
                  "text": "DFS",
                  "link": "/dsa/thuat-toan/dfs"
                },
                {
                  "text": "BFS",
                  "link": "/dsa/thuat-toan/bfs"
                }
              ]
            },
            {
              "text": "Sắp Xếp",
              "collapsed": true,
              "items": [
                {
                  "text": "Quick Sort",
                  "link": "/dsa/thuat-toan/quick-sort"
                },
                {
                  "text": "Merge Sort",
                  "link": "/dsa/thuat-toan/merge-sort"
                },
                {
                  "text": "Heap Sort",
                  "link": "/dsa/thuat-toan/heap-sort"
                },
                {
                  "text": "Counting / Radix Sort",
                  "link": "/dsa/thuat-toan/counting-radix-sort"
                }
              ]
            },
            {
              "text": "Thuật Toán Đồ Thị",
              "collapsed": true,
              "items": [
                {
                  "text": "Dijkstra",
                  "link": "/dsa/thuat-toan/dijkstra"
                },
                {
                  "text": "A* (A-Star)",
                  "link": "/dsa/thuat-toan/a-star"
                },
                {
                  "text": "Topological Sort",
                  "link": "/dsa/thuat-toan/topological-sort"
                },
                {
                  "text": "Minimum Spanning Tree",
                  "link": "/dsa/thuat-toan/mst"
                },
                {
                  "text": "Strongly Connected Components",
                  "link": "/dsa/thuat-toan/scc"
                }
              ]
            },
            {
              "text": "Thuật Toán Chuỗi",
              "collapsed": true,
              "items": [
                {
                  "text": "KMP / Rabin-Karp",
                  "link": "/dsa/thuat-toan/kmp-rabin-karp"
                },
                {
                  "text": "Levenshtein Distance",
                  "link": "/dsa/thuat-toan/levenshtein"
                },
                {
                  "text": "Longest Common Subsequence",
                  "link": "/dsa/thuat-toan/lcs"
                },
                {
                  "text": "Suffix Array / Tree",
                  "link": "/dsa/thuat-toan/suffix"
                }
              ]
            },
            {
              "text": "Quy Hoạch Động",
              "collapsed": true,
              "items": [
                {
                  "text": "Knapsack",
                  "link": "/dsa/thuat-toan/knapsack"
                },
                {
                  "text": "Longest Increasing Subsequence",
                  "link": "/dsa/thuat-toan/lis"
                },
                {
                  "text": "Edit Distance",
                  "link": "/dsa/thuat-toan/edit-distance"
                },
                {
                  "text": "Fibonacci / Memoization",
                  "link": "/dsa/thuat-toan/fibonacci-memo"
                }
              ]
            }
          ]
        },
        {
          "text": "🏗️ DSA Theo Thành Phần Web App",
          "collapsed": true,
          "items": [
            {
              "text": "Frontend (React/Vue/Angular)",
              "link": "/dsa/theo-thanh-phan/frontend"
            },
            {
              "text": "Backend (Node.js/Python/Go)",
              "link": "/dsa/theo-thanh-phan/backend"
            },
            {
              "text": "Database",
              "link": "/dsa/theo-thanh-phan/database"
            },
            {
              "text": "DevOps & Infrastructure",
              "link": "/dsa/theo-thanh-phan/devops"
            }
          ]
        },
        {
          "text": "🗓️ Tuần 1: Foundation",
          "collapsed": true,
          "items": [
            {
              "text": "Day 1: Hash Map + User Registration",
              "link": "/dsa/tuan-1/day-1"
            },
            {
              "text": "Day 2: Array + Sorting + Feed",
              "link": "/dsa/tuan-1/day-2"
            },
            {
              "text": "Day 3: Tree + Comment Thread",
              "link": "/dsa/tuan-1/day-3"
            },
            {
              "text": "Day 4: Trie + Search User",
              "link": "/dsa/tuan-1/day-4"
            },
            {
              "text": "Day 5: Stack + Undo/Redo",
              "link": "/dsa/tuan-1/day-5"
            },
            {
              "text": "Day 6: Queue + Notification",
              "link": "/dsa/tuan-1/day-6"
            },
            {
              "text": "Day 7: Review + Mini Project",
              "link": "/dsa/tuan-1/day-7"
            }
          ]
        },
        {
          "text": "🚀 Tuần 2: Scale",
          "collapsed": true,
          "items": [
            {
              "text": "Day 8: Binary Search + Pagination",
              "link": "/dsa/tuan-2/day-8"
            },
            {
              "text": "Day 9: Heap + Trending Topics",
              "link": "/dsa/tuan-2/day-9"
            },
            {
              "text": "Day 10: Graph + BFS + Mutual Friends",
              "link": "/dsa/tuan-2/day-10"
            },
            {
              "text": "Day 11: Graph + DFS + Friend Suggestions",
              "link": "/dsa/tuan-2/day-11"
            },
            {
              "text": "Day 12: Queue + Pub/Sub + Real-time Chat",
              "link": "/dsa/tuan-2/day-12"
            },
            {
              "text": "Day 13: Merge K Lists + News Feed",
              "link": "/dsa/tuan-2/day-13"
            },
            {
              "text": "Day 14: Review + Build Chat + Recommendation",
              "link": "/dsa/tuan-2/day-14"
            }
          ]
        },
        {
          "text": "🧠 Tuần 3: Intelligence",
          "collapsed": true,
          "items": [
            {
              "text": "Day 15: KMP + Spam Filter",
              "link": "/dsa/tuan-3/day-15"
            },
            {
              "text": "Day 16: Inverted Index + Full-text Search",
              "link": "/dsa/tuan-3/day-16"
            },
            {
              "text": "Day 17: PageRank + Personalized Feed",
              "link": "/dsa/tuan-3/day-17"
            },
            {
              "text": "Day 18: LRU/LFU Cache",
              "link": "/dsa/tuan-3/day-18"
            },
            {
              "text": "Day 19: Sliding Window + Rate Limiter",
              "link": "/dsa/tuan-3/day-19"
            },
            {
              "text": "Day 20: Consistent Hashing",
              "link": "/dsa/tuan-3/day-20"
            },
            {
              "text": "Day 21: Review + Build Feed + Search + Rate Limiter",
              "link": "/dsa/tuan-3/day-21"
            }
          ]
        },
        {
          "text": "🛡️ Tuần 4: Resilience",
          "collapsed": true,
          "items": [
            {
              "text": "Day 22: Load Balancing + Failover",
              "link": "/dsa/tuan-4/day-22"
            },
            {
              "text": "Day 23: Leader Election + Replication",
              "link": "/dsa/tuan-4/day-23"
            },
            {
              "text": "Day 24: Sliding Window Protocol + Resumable Upload",
              "link": "/dsa/tuan-4/day-24"
            },
            {
              "text": "Day 25: Dijkstra + A* + Shortest Path",
              "link": "/dsa/tuan-4/day-25"
            },
            {
              "text": "Day 26: Topological Sort + Job Scheduler",
              "link": "/dsa/tuan-4/day-26"
            },
            {
              "text": "Day 27: External Sort + MapReduce + Log Analysis",
              "link": "/dsa/tuan-4/day-27"
            },
            {
              "text": "Day 28: LCS + Diff Algorithm",
              "link": "/dsa/tuan-4/day-28"
            },
            {
              "text": "Day 29: System Design Tổng Hợp",
              "link": "/dsa/tuan-4/day-29"
            },
            {
              "text": "Day 30: Final Project - Deploy ConnectMe",
              "link": "/dsa/tuan-4/day-30"
            }
          ]
        },
        {
          "text": "🏗️ Kiến Trúc Tổng Hợp",
          "collapsed": true,
          "items": [
            {
              "text": "ConnectMe Architecture Overview",
              "link": "/dsa/kien-truc/overview"
            },
            {
              "text": "Client Layer",
              "link": "/dsa/kien-truc/client"
            },
            {
              "text": "API Gateway",
              "link": "/dsa/kien-truc/api-gateway"
            },
            {
              "text": "Microservices Layer",
              "link": "/dsa/kien-truc/microservices"
            },
            {
              "text": "Data Layer",
              "link": "/dsa/kien-truc/data-layer"
            }
          ]
        },
        {
          "text": "📚 Lộ Trình Bổ Sung & Tips",
          "collapsed": true,
          "items": [
            {
              "text": "Lộ Trình 14 Tuần (LeetCode)",
              "link": "/dsa/bo-sung/14-tuan"
            },
            {
              "text": "Tips Thực Tế",
              "link": "/dsa/bo-sung/tips"
            },
            {
              "text": "Big O Analysis Guide",
              "link": "/dsa/bo-sung/big-o"
            },
            {
              "text": "Pattern Recognition",
              "link": "/dsa/bo-sung/patterns"
            }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://tuanlee-tech.github.io/dsa' }
    ]
  }
})
