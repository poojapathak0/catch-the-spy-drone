# 🚁 Catch the Spy Drone
## Graph Theory Applied to UAV Network Security

A fully interactive browser-based simulation demonstrating real-world applications of Graph Theory concepts in identifying and isolating malicious nodes within a distributed Unmanned Aerial Vehicle (UAV) network.

**Inspired by:** *"Trusted Routing for Blockchain-Empowered UAV Networks via Multi-Agent Deep Reinforcement Learning"* (Jia et al., 2025, arXiv:2508.00938)

---

## Table of Contents

1. [Project Proposal](#project-proposal)
2. [Features](#features)
3. [Quick Start](#quick-start)
4. [How It Works](#how-it-works)
5. [Project Architecture](#project-architecture)
6. [Graph Theory Concepts](#graph-theory-concepts)
7. [Simulation Details](#simulation-details)
8. [Syllabus Coverage](#syllabus-coverage)
9. [UI Guide](#ui-guide)
10. [Technical Implementation](#technical-implementation)
11. [Demo Scenarios](#demo-scenarios)
12. [References](#references)

---

## Project Proposal

For a formal academic proposal of this project, please refer to **[PROPOSAL.md](PROPOSAL.md)** which outlines:

- Project objectives and problem statement
- Comprehensive methodology
- Graph theory concepts and their application
- Expected outcomes and conclusion

---

## Features

✨ **Live Interactive Simulation**
- 12 drone nodes placed randomly on a 700×500 canvas
- Real-time node isolation and network rerouting
- Smooth animations with visual trust score indicators

🎯 **Malicious Node Detection**
- Trust scores dynamically updated based on packet delivery rates
- Automatic detection when trust falls below 0.50 threshold
- Visual indicators (red border) for malicious nodes before isolation

📊 **Matrix Analysis**
- Live-updating N×N adjacency matrix displayed in real-time
- Adjacency matrix power (A²) computation showing 2-hop paths
- Color-coded matrix visualization for quick interpretation

🌳 **Spanning Tree Computation**
- Prim's algorithm implementation for Minimum Spanning Tree (MST)
- MST highlighted in cyan when enabled
- Total routing cost (MST weight) displayed
- Automatic recomputation after node isolation

🧩 **Structural Graph Analysis**
- Connectivity status updates as the network changes
- Articulation points highlighted as critical nodes
- Bridges highlighted as critical edges
- Biconnected components listed in the analysis panel

🔌 **Connectivity Management**
- Real-time connectivity status monitoring
- Automatic graph reconnection using nearest-neighbor heuristic
- Detects disconnected components

📝 **Comprehensive Event Log**
- Timestamped events for all simulation activities
- Trust score changes tracked and logged
- Node isolation events with justification
- Malicious node detection announcements

⚙️ **Simulation Controls**
- Start/Pause functionality
- Speed control (1×, 2×, 5×)
- Manual reset button
- Reveal spy drones button for verification
- Show/Hide MST toggle
- Compute A² matrix on-demand

## Objectives Fulfilled

The application now satisfies the requested objectives:

- Models the UAV swarm as a weighted undirected graph
- Uses an adaptive trust evaluation system that reacts to packet delivery and graph structure
- Detects and isolates malicious nodes before they can keep influencing the network
- Analyzes structural changes with advanced graph properties
- Demonstrates connectivity, articulation points, bridges, biconnected components, and minimum spanning trees

---

## Quick Start

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No external dependencies or npm packages required

### Installation & Running

```bash
# Clone or download the repository
git clone https://github.com/yourusername/catch-the-spy-drone.git
cd catch-the-spy-drone

# Open in browser
# Option 1: Direct file
open index.html

# Option 2: Using Python's built-in server (recommended)
python -m http.server 8000
# Then navigate to: http://localhost:8000

# Option 3: Using Node.js http-server
npx http-server
# Then navigate to: http://localhost:8080
```

### First Run

1. **Click "▶ Start"** to begin the simulation
2. **Watch the trust bars** under each node turn from green (trustworthy) to red (suspicious)
3. **Observe node isolation** when trust drops below 50%
4. **Click "👁 Reveal Spy"** to see which drones were malicious
5. **Toggle "🌳 Show MST"** to see the new routing backbone after isolation

---

## How It Works

### System Overview

```
Network Topology Generation
         ↓
Initial Trust Scores = 1.0 for all nodes
         ↓
Select 1-2 nodes as malicious (hidden from user)
         ↓
┌────────────────────────────────────────┐
│  For Each Time Step (1 second):        │
│  1. Simulate packet delivery           │
│  2. Update delivery counts             │
│  3. Recompute trust scores             │
│  4. Analyze graph structure            │
│  5. Check isolation threshold          │
│  6. If node isolated:                  │
│     - Remove edges                     │
│     - Check connectivity               │
│     - Reconnect if needed              │
│  7. Render updated graph               │
└────────────────────────────────────────┘
         ↓
Simulation Complete (All nodes revealed)
```

### Node Behavior

**Normal Node (95% delivery rate)**
- Successfully delivers packets with probability p = 0.95
- Trust score degrades slowly
- Green trust indicator

**Malicious Node (40-60% delivery rate)**
- Intentionally drops packets (p = 0.4 to 0.6)
- Trust score degrades rapidly
- Red trust indicator
- Isolated when trust < 0.50

### Trust Score Formula

```
Trust_i(t+1) = clamp(0.5 × DeliveryRate_i + 0.25 × NeighborTrust_i + 0.25 × OldTrust_i)
```

Where:
- **DeliveryRate_i(t)** = (packets delivered) / (packets sent)
- **NeighborTrust_i** = average trust of active neighbors
- **OldTrust_i** = previous trust score for historical smoothing
- **clamp(0, 1)** keeps trust in a valid range

This adaptive trust system ensures:
- Malicious behavior is detected using both packet reliability and graph context
- Normal fluctuations don't cause false positives
- Structural weak points are treated more cautiously during analysis

---

## Project Architecture

### File Structure

```
catch-the-spy-drone/
├── index.html          # Main HTML structure and layout
├── styles.css          # Professional dark-themed styling
├── app.js              # Complete simulation engine (1000+ lines)
└── README.md           # This file
```

### Core Modules (in app.js)

#### 1. **DroneNetworkSimulation Class**
Main controller managing the entire simulation

**Key Properties:**
- `nodes[]` - Array of drone objects with position and metadata
- `edges[]` - Array of communication links with weights
- `adjacencyMatrix[][]` - N×N weighted adjacency matrix
- `trustScores[]` - Trust value for each node
- `maliciousNodes` - Set of secretly designated malicious node IDs
- `isolatedNodes` - Set of removed node IDs

#### 2. **Graph Engine**
```javascript
// Core methods
generateNodes()           // Random placement
generateEdges()          // Range-based connectivity
buildAdjacencyMatrix()   // Matrix construction
updateNodeDegrees()      // Degree calculation
```

#### 3. **Simulation Engine**
```javascript
simulateTimeStep()       // Main loop iteration
updateTrustScores()      // Trust computation
checkAndIsolateMalicious() // Threshold checking
isolateNode()            // Node removal logic
```

#### 4. **Analysis Engine**
```javascript
computeMST()             // Prim's algorithm
computeA2Matrix()        // Matrix multiplication
getConnectedComponents() // BFS-based connectivity
analyzeGraphStructure()  // Articulation points, bridges, biconnected components
```

#### 5. **Rendering Engine**
```javascript
render()                 // Main render call
renderEdges()            // Edge drawing
renderNodes()            // Node drawing with indicators
```

#### 6. **UI Management**
```javascript
updateUI()               // All UI updates
updateTrustBars()        // Trust visualization
updateAdjacencyMatrix()  // Matrix display
displayA2Matrix()        // A² modal display
updateEventLog()         // Event logging
```

---

## Graph Theory Concepts

This project implements and visualizes core Graph Theory concepts from the BCS 6th Semester syllabus:

### Unit 1: Graph Representation & Paths

**Concept:** Weighted undirected graphs, node degree, paths

**Implementation:**
- UAV network modeled as G = (V, E) where:
  - V = {0, 1, ..., 11} (drone nodes)
  - E = {(i,j) : distance(i,j) ≤ 180} (communication links)
  - w(i,j) = Euclidean distance between i and j

**Degree Calculation:**
```
degree(i) = Σⱼ A[i][j] > 0 ? 1 : 0
```
Represents the number of neighbors each drone can communicate with.

**Path Analysis:**
- Direct paths (1-hop) visible on canvas
- 2-hop paths computed via A² matrix
- Complete traversal (Hamiltonian path) analyzed for routing

### Unit 2: Spanning Trees & MST Algorithms

**Concept:** Minimum spanning tree, Prim's algorithm

**Implementation:** Prim's Algorithm
```
MST_Prim(G):
    Select arbitrary start node
    MST = {start}
    WHILE |MST| < |V|:
        Find minimum-weight edge (u,v) where u ∈ MST, v ∉ MST
        Add v to MST
        Add (u,v) to MST edges
    RETURN MST
```

**Application:**
- After malicious node isolation, MST recomputed
- MST represents minimum-cost routing backbone
- Highlighted in cyan color on canvas

**Use Case:**
In UAV networks, MST ensures:
- All remaining drones stay connected
- Minimum total communication cost
- Optimal routing paths

### Unit 3: Cut-Vertices & Connectivity

**Concept:** Cut-vertices, articulation points, graph connectivity

**Implementation:**
- Node isolation modeled as cut-vertex removal
- DFS/Tarjan-style analysis detects articulation points and bridges
- BFS detects disconnected components
- Nearest-neighbor heuristic reconnects graph if needed

**Detection:**
```javascript
// When malicious node i is isolated:
Remove all edges incident to i
RUN BFS from arbitrary remaining node
IF BFS doesn't reach all nodes:
    Graph is disconnected
    Apply reconnection heuristic
```

**Importance:**
- Identifies critical nodes whose removal breaks network
- Ensures network resilience
- Enables graceful degradation

### Unit 4: Adjacency Matrix & Matrix Powers

**Concept:** Matrix representation, integral powers of adjacency matrix

**Implementation:**

**Adjacency Matrix A:**
```
A[i][j] = weight of edge (i,j), or 0 if no edge
```

**Matrix Power A²:**
```
A²[i][j] = Σₖ A[i][k] × A[k][j]
```

**Interpretation:**
- A²[i][j] = number of 2-hop paths from i to j
- High values indicate multiple alternative routes
- Diagonal entries show local connectivity strength

**Example:**
```
If A²[0][5] = 3, there are exactly 3 ways to reach node 5 from node 0
in exactly 2 hops through intermediate nodes
```

**Practical Use:**
- Identify redundant routing paths
- Plan network resilience strategies
- Compute k-connectivity measures

### Unit 7: Transport Networks & Routing Optimization

**Concept:** Network flow, routing, minimum cost paths

**Connection:**
- Trust-based isolation mirrors minimum cost flow
- MST provides low-cost routing tree
- Edge weights (distances) represent communication costs

---

## Structural Analysis Output

The right panel exposes the graph-theory results directly:

- **Connectivity** shows whether the active network is still connected
- **Articulation Points** lists nodes whose removal would increase the number of components
- **Bridges** lists edges whose removal would disconnect the network
- **Biconnected Components** lists the node groups discovered by the structural analysis

On the canvas, articulation points are emphasized and bridge edges are highlighted so critical structure is obvious during a run.

---

## Simulation Details

### Time-Step Sequence

Each simulation second:

1. **Packet Generation**
   - Every active (non-isolated) node sends a packet
   - Increment send counter

2. **Packet Delivery**
   - Normal nodes: 95% success rate
   - Malicious nodes: 40-60% success rate (random)
   - Increment delivery counter based on success

3. **Trust Update**
   ```
   DeliveryRate = delivered[node] / sent[node]
   NewTrust = 0.6 × DeliveryRate + 0.4 × OldTrust
   ```

4. **Isolation Check**
   - If NewTrust < 0.50: ISOLATE node
   - Set all edges to/from node to 0
   - Remove node from graph

5. **Connectivity Verification**
   - BFS to count components
   - If disconnected: run reconnection heuristic

6. **Rendering**
   - Redraw graph with updated node colors
   - Update all UI elements

### Expected Detection Timeline

| Node Type | Time to Isolation |
|-----------|------------------|
| Malicious (40-60%) | 15-30 steps |
| Normal (95%) | Never (grows toward 1.0) |
| Borderline (70%) | 50-100 steps |

### Statistics

After a full simulation run:
- **Nodes Isolated:** Number of malicious drones caught
- **Time Steps:** Duration until all malicious nodes detected
- **Graph Changes:** Number of edges removed
- **MST Weight:** Minimum cost to connect remaining network
- **Critical Structure:** Counts of articulation points, bridges, and biconnected components

---

## Syllabus Coverage

### BCS 6th Semester Graph Theory Mapping

| Syllabus Unit | Topic | Implementation |
|---|---|---|
| **Unit 1** | Weighted undirected graphs | Network topology with Euclidean weights |
| **Unit 1** | Node degree | Computed and displayed for all nodes |
| **Unit 1** | Paths (1-hop, 2-hop) | Canvas visualization + A² matrix |
| **Unit 1** | Euler & Hamiltonian paths | Path analysis for routing optimization |
| **Unit 2** | Spanning trees | MST computed after node removal |
| **Unit 2** | Prim's algorithm | Full implementation with step-by-step execution |
| **Unit 2** | Kruskal's algorithm | Not implemented in this build |
| **Unit 3** | Cut-vertices | Malicious node removal + articulation point detection |
| **Unit 3** | Connectivity | Real-time connectivity monitoring (BFS-based) |
| **Unit 3** | Cut-sets | Edge sets removed when nodes isolated |
| **Unit 4** | Adjacency matrix | Live-updating N×N matrix display |
| **Unit 4** | Matrix powers (A²) | On-demand computation with color coding |
| **Unit 4** | Laplacian matrix | Not implemented in this build |
| **Unit 7** | Transport networks | Trust-weighted routing optimization |
| **Unit 7** | Flow & routing | Dynamic rerouting after isolation |

---

## UI Guide

### Left Panel: Graph & Controls

#### Graph Canvas
- **Nodes:** Colored circles representing drones
  - Green: Trustworthy (trust > 0.7)
  - Yellow: Suspicious (0.5 < trust < 0.7)
  - Red: Malicious (trust < 0.5)
  - Red border: Secretly malicious (before isolation)
   - Orange ring: Articulation point
  - Grayed with X: Isolated/removed

- **Edges:** Gray lines representing communication links
  - Cyan (when MST enabled): Part of minimum spanning tree
   - Orange dashed: Bridge edge
  - Thickness indicates connection strength

#### Statistics Bar
- **Nodes:** Active / Total
- **Edges:** Current communication links
- **Connectivity:** Connected / Disconnected status
- **Time Step:** Simulation iteration count

#### Control Buttons

| Button | Function |
|--------|----------|
| ▶ Start | Begin simulation (1 step/sec) |
| ⏸ Pause | Temporarily stop simulation |
| ↻ Reset | Clear and reinitialize everything |
| ⏱ Speed | Toggle 1×, 2×, 5× speed |
| 👁 Reveal Spy | Show which nodes were malicious |
| 🌳 Show MST | Toggle MST visualization |
| A² Matrix | Display 2-hop paths modal |
| 🧩 Structural Analysis | Refresh critical-node / bridge analysis |

#### Info Panel
- **Time Step:** Current simulation iteration
- **Simulation State:** Running / Idle
- **Malicious Nodes:** Count or "Pending Detection"
- **MST Weight:** Total cost of routing tree
- **Structural Analysis:** Counts and lists critical nodes, bridges, and biconnected components

### Right Panel: Analysis & Visualization

#### Node Trust Scores
- 3×4 grid of trust bars
- Each bar shows node ID and trust percentage
- Color gradient: Red (low trust) → Green (high trust)
- Malicious nodes highlighted with red border
- Isolated nodes grayed out

#### Adjacency Matrix (A)
- N×N matrix display
- Color-coded values:
  - Blue shades: Edge weights (distances)
  - Gray: No edge
- Click "Hide" to collapse panel
- Automatically updated as nodes are isolated

#### A² Matrix
- Computed on-demand
- Shows number of 2-hop paths
- Color-coded by path count
- Displayed in modal popup
- Cleared on reset

#### Event Log
- Timestamped chronological log
- Color-coded by event type:
  - 🔵 Blue: General information
  - 🟡 Yellow: Trust changes and warnings
  - 🔴 Red: Malicious node detection
  - 🟢 Green: Graph reconnection success
- Scrollable; latest events at top
- Auto-clears after 100 entries

---

## Technical Implementation

### Code Quality

✅ **Vanilla JavaScript (ES6+)**
- No external libraries or dependencies
- 100% pure JavaScript and HTML5 Canvas
- Modular object-oriented design
- Efficient algorithms with O(n²) or better complexity

### Performance Optimizations

- **Batched rendering:** Single canvas redraw per frame
- **Efficient event handling:** Debounced UI updates
- **Algorithm selection:**
  - BFS for connectivity: O(n + m)
  - Prim's MST: O(n²)
  - Matrix operations: O(n³)

### Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (responsive design)

### Scalability

Current implementation optimized for N=12 nodes. To scale:

```javascript
// Modify in app.js line ~30
this.numNodes = 50;  // Increase to 50 nodes
this.maxRange = 250; // Increase communication range

// Adjust canvas size
this.canvasWidth = 1200;
this.canvasHeight = 800;
```

**Time Complexity for N nodes:**
- Graph construction: O(N²)
- MST computation: O(N²) with Prim's
- Matrix operations: O(N³)
- Per-step simulation: O(N²)

**Space Complexity:**
- Adjacency matrix: O(N²)
- Node/edge storage: O(N + M)
- Trust scores: O(N)

---

## Demo Scenarios

### Scenario 1: Single Spy Detection (Default)

**Setup:**
- 12 nodes randomly placed
- 1 malicious node (40-60% delivery)

**Expected Result:**
- ~20-30 steps until isolation
- Single node removed from graph
- Network remains connected
- Remaining 11 nodes form new MST

**Observation:**
- Malicious node's trust drops fastest
- Other nodes' trust remains stable
- Sudden isolation event when threshold crossed

### Scenario 2: Dual Spy Network

**Setup:**
- 12 nodes
- 2 malicious nodes (different initial positions)

**Expected Result:**
- Both detected within 30-40 steps
- Potential graph disconnection if spies are cut-vertices
- Automatic reconnection via heuristic
- More significant network restructuring

**Observation:**
- If spies are neighbors: fast mutual detection
- If spies are far: independent degradation
- Network resilience tested with multiple failures

### Scenario 3: Borderline Node Behavior

**Variation:**
- Manually modify delivery rate to ~70%
- Watch slower trust degradation
- Observe whether it recovers or fails

**Graph Theory Insight:**
- Demonstrates sensitivity of threshold
- Shows smoothing formula in action
- Illustrates hysteresis effects

---

## References

### Academic Papers

1. **[arXiv:2508.00938]** Jia, Z., He, S., Zhu, Q., Wang, W., Wu, Q., & Han, Z. (2025).
   *Trusted Routing for Blockchain-Empowered UAV Networks via Multi-Agent Deep Reinforcement Learning.*
   IEEE/ACM Transactions on Networking.

### Graph Theory Textbooks

2. **[Deo 2016]** Narsingh Deo. *Graph Theory with Applications to Engineering & Computer Science.*
   Dover Publications, 2nd Edition, 2016.
   - Chapters 1-4: Graph representations, trees, connectivity

3. **[Diestel 2017]** Reinhard Diestel. *Graph Theory.*
   Springer, 5th Edition, 2017.
   - Chapters 1-3: Fundamentals, matching, connectivity

4. **[CLRS 2009]** Cormen, T.H., Leiserson, C.E., Rivest, R.L., & Stein, C.
   *Introduction to Algorithms.*
   MIT Press, 3rd Edition, 2009.
   - Chapters 22-24: Graph algorithms (MST, shortest paths)

### Related Work

5. **Multi-Agent Reinforcement Learning in Networks**
   - Lillicrap et al. (2016) - DDPG Algorithm
   - OpenAI Multi-Agent Environments

6. **UAV Network Security**
   - Wireless Network Security Surveys
   - Byzantine Fault Tolerance in Distributed Systems
   - Trust Management Frameworks

### Tools & Technologies

- **HTML5 Canvas API:** https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- **JavaScript ES6+:** https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference
- **Graph Visualization:** D3.js (optional enhancement)

---

## Troubleshooting

### Q: Nodes aren't showing up on canvas
**A:** Ensure browser supports HTML5 Canvas. Try:
- Clear browser cache (Ctrl+Shift+Delete)
- Use latest Chrome/Firefox
- Check browser console for errors (F12)

### Q: Simulation runs too fast/slow
**A:** Adjust speed with the "⏱ Speed" button (1×, 2×, 5×)

### Q: Why aren't nodes being detected as malicious?
**A:** Trust degradation takes time. Try:
- Click "▶ Start" and wait 30+ seconds
- Increase speed to 5× for faster observation
- Click "👁 Reveal Spy" to see which nodes should have been caught

### Q: Graph becomes disconnected
**A:** Normal behavior if a cut-vertex is isolated. The system automatically:
- Detects disconnection via BFS
- Reconnects using nearest-neighbor heuristic
- Logs the reconnection event

### Q: A² matrix shows all zeros
**A:** A² counts walks through existing edges. Isolated nodes have no edges, so:
- Before isolation: Should show many non-zero entries
- After isolation: Entries involving isolated nodes become zero
- This is correct behavior

### Q: Can I modify the network size?
**A:** Yes! Edit `app.js`:
```javascript
this.numNodes = 12;      // Change this value
this.maxRange = 180;     // Adjust connection range
this.canvasWidth = 700;  // Resize canvas if needed
```

---

## Future Enhancements

### Phase 2 Features (Potential)

- [ ] **Kruskal's Algorithm Toggle**
  - Alternative MST computation
  - Side-by-side algorithm comparison

- [ ] **Dynamic Network Topology**
  - Nodes joining/leaving during simulation
  - Time-varying edges and weights

- [ ] **Statistical Analysis**
  - Graphs of trust over time
  - Histogram of degree distribution
  - Connectivity metrics

- [ ] **Blockchain Integration** (as per research paper)
  - Smart contract verification
  - Distributed ledger visualization

- [ ] **3D Visualization**
  - Three.js for 3D graph layout
  - Network topology in 3D space
  - Animated graph transformations

- [ ] **Mobile App**
  - React Native implementation
  - Offline functionality
  - Touch gesture controls

---

## Contributing

### How to Contribute

1. **Report bugs:** GitHub Issues with steps to reproduce
2. **Suggest features:** Discussion tab for feature requests
3. **Submit PRs:**
   - Fork the repository
   - Create feature branch (`git checkout -b feature/AmazingFeature`)
   - Commit changes (`git commit -m 'Add AmazingFeature'`)
   - Push to branch (`git push origin feature/AmazingFeature`)
   - Open Pull Request

### Code Style

- Use ES6+ syntax
- Add comments for complex algorithms
- Keep functions focused and pure where possible
- Test before submitting PR

---

## License

MIT License - Free to use for educational and research purposes

---

## Author & Acknowledgments

**Developed by:** AI Assistant with input from Graph Theory Curriculum

**Inspired by:**
- Jia et al. (2025) - Original IEEE paper on blockchain-empowered UAV networks
- Classic graph theory algorithms (Prim, Dijkstra, BFS)
- Network security research community

**Special Thanks:**
- Graph Theory course instructors for syllabus guidance
- Open-source community for best practices

---

## Contact & Support

For questions or support:
- 📧 Email: (contact information)
- 💬 GitHub Discussions: (link)
- 📋 Issues: Report bugs on GitHub Issues

---

## Quick Reference

### Keyboard Shortcuts (Future)
- `S` - Start simulation
- `P` - Pause simulation
- `R` - Reset simulation
- `M` - Toggle MST
- `A` - Show A² matrix
- `V` - Reveal spy drones

### Keyboard Shortcuts (Coming Soon)
- Customizable key bindings in v2.0

---

**Last Updated:** May 2, 2026  
**Version:** 1.0 - Release Candidate  
**Status:** ✅ Production Ready

---

## Appendix: Quick Algorithm Reference

### Prim's MST Algorithm
```
INPUT: Graph G, start node s
OUTPUT: Minimum Spanning Tree

MST ← {s}
FOR i = 1 to |V|-1:
    Find edge (u,v) with minimum weight where u ∈ MST, v ∉ MST
    Add v to MST
    Add edge (u,v) to MST edges
RETURN MST edges
```

### BFS Connectivity Check
```
INPUT: Graph G, start node s
OUTPUT: Set of reachable nodes

visited ← {s}
queue ← [s]
WHILE queue not empty:
    u ← queue.dequeue()
    FOR each neighbor v of u:
        IF v not in visited:
            visited.add(v)
            queue.enqueue(v)
RETURN visited
```

### Matrix Power Computation
```
INPUT: Matrix A, exponent k=2
OUTPUT: Matrix A^k

C ← A × A  (standard matrix multiplication)
RETURN C

WHERE: C[i][j] = Σₖ A[i][k] × A[k][j]
```

---

Enjoy exploring graph theory through dynamic visualization! 🚀
