# Quick Start Guide - Catch the Spy Drone

## 🚀 Get Started in 30 Seconds

### Step 1: Open the Application
Simply open `index.html` in your web browser. No installation needed!

```bash
# Option A: Direct open (easiest)
# Just double-click index.html

# Option B: Using Python (better for larger projects)
python -m http.server 8000
# Then open: http://localhost:8000

# Option C: Using Node.js
npx http-server
# Then open: http://localhost:8080
```

---

## 📖 First Time Tutorial (2 minutes)

### 1. **Launch the Simulation** ▶️
Click the **"▶ Start"** button to begin. You'll see:
- 12 drone nodes scattered on the canvas
- Green/yellow/red trust indicators forming under each node
- Animated edges (communication links) between nearby nodes

### 2. **Watch the Detection** 👁️
As the simulation runs:
- Trust scores update every 1 second
- Most nodes stay green (trustworthy)
- 1-2 nodes gradually turn yellow → red (malicious)
- Red nodes will eventually be **isolated with a red X**

### 3. **Reveal the Spy** 🔍
Before a node is caught:
1. Click **"👁 Reveal Spy"** button
2. Check the Event Log to see which nodes were spies
3. Click again to hide (for fun to guess correctly!)

### 4. **View the Spanning Tree** 🌳
After nodes are isolated:
1. Click **"🌳 Show MST"** button
2. See cyan-colored edges form a new routing tree
3. This is the minimum-cost path connecting all remaining drones

### 5. **Analyze the Matrix** 📊
- **Adjacency Matrix (A):** Shows which nodes can reach each other
  - Right panel displays live N×N matrix
  - Blue = connected; Gray = no connection

- **A² Matrix:** Shows 2-hop paths
  - Click **"A² Matrix"** button
  - Higher numbers = more alternative routes through intermediate nodes

---

## 🎮 Complete Button Guide

| Button | Does | When to Use |
|--------|------|------------|
| ▶ Start | Begins simulation | Initial launch |
| ⏸ Pause | Pauses simulation | To examine graph details |
| ↻ Reset | Clear and restart | To run again or change something |
| ⏱ Speed | 1×/2×/5× speed | To slow down or speed up time |
| 👁 Reveal Spy | Show malicious node IDs | To verify/cheat |
| 🌳 Show MST | Toggle tree visualization | After nodes are isolated |
| A² Matrix | Compute 2-hop paths | To analyze connectivity |

---

## 📺 What You're Seeing

### Graph Canvas (Left Side)

**Node Colors:**
- 🟢 **Green**: Trustworthy (trust > 0.7)
- 🟡 **Yellow**: Suspicious (0.5 < trust < 0.7)
- 🔴 **Red**: Malicious (trust < 0.5) or Isolated (with X)
- ⚫ **Gray**: Removed from network

**Edge (Line) Colors:**
- ⚪ **Gray**: Normal communication link
- 🔵 **Cyan** (if Show MST): Minimum spanning tree edge

### Trust Bars (Right Side, Top)
- 3×4 grid of bars
- Each bar = one drone
- Fill percentage = current trust level (0-100%)
- Updated live as simulation runs

### Event Log (Right Side, Bottom)
- Timestamped record of all events
- Color-coded:
  - 🔵 Blue = Info
  - 🟡 Yellow = Warnings
  - 🔴 Red = Malicious detected
  - 🟢 Green = Network fixed

---

## 🎯 Sample Simulation Flow

```
T=0s:   Click ▶ Start → All nodes green, trust = 1.0
T=5s:   Normal nodes stay ~0.95 trust
T=5s:   Malicious nodes drop to ~0.5-0.7
T=20s:  One node turns red → "DETECTED: Node 7 isolated as SPY!"
T=25s:  Remaining 11 nodes reconnect automatically
T=30s:  Second malicious node isolated (if present)
T=35s:  Click 🌳 Show MST → See new routing tree
        Click A² Matrix → Analyze 2-hop connectivity
T=40s:  Click ⏸ Pause → Examine matrices and statistics
```

---

## 🔧 Troubleshooting

### "Nothing is happening"
- Make sure you clicked **▶ Start**
- Check browser console (F12) for errors
- Try refreshing the page

### "Simulation is too fast/slow"
- Click **⏱ Speed** to change from 1×, 2×, or 5×
- Currently running at `1× = 1 step per second`

### "Why are nodes staying green?"
- Normal nodes have 95% delivery rate (expected!)
- Malicious nodes (40-60% delivery) get red first
- Give it 20-30 seconds for detection
- Use **⏱ 5× Speed** to watch faster

### "Graph looks broken after isolation"
- That's working as intended!
- Isolated node removes all its edges
- System auto-reconnects using nearest neighbor
- Check Event Log for confirmation

### "A² matrix is blank/showing zeros"
- This is correct for isolated nodes
- Click **Reset** and view A² before isolation
- Or pause mid-simulation before all nodes are removed

---

## 📊 Understanding the Theory

### Trust Score Formula (Simple)
```
Each second:
  - Nodes send packets
  - Normal nodes deliver 95% (trust stays high)
  - Malicious nodes deliver 40-60% (trust drops fast)
  
Trust = 0.6 × (delivery rate) + 0.4 × (last trust)
  → When Trust < 0.50: ISOLATE NODE
```

### Why Graph Theory?
This simulation demonstrates 5 core concepts:
1. **Adjacency Matrix** - How to represent a graph mathematically
2. **Matrix Powers (A²)** - Finding multi-hop paths
3. **Spanning Trees** - Finding minimum-cost network backbone
4. **Cut-Vertices** - Identifying critical nodes
5. **Connectivity** - Detecting and fixing disconnected components

---

## 🏆 Fun Experiments

### Experiment 1: Speed Run
Set to **5× Speed** and watch how fast a spy gets caught. Can you detect it before the system does?

### Experiment 2: Network Resilience
- Start simulation
- Manually note which nodes are edge nodes (low degree)
- Pause and check if they're isolated (they're often cut-vertices)

### Experiment 3: Matrix Analysis
- Start with **Show MST** on
- Pause at various points
- Compute **A²** to see how many 2-hop paths exist
- Notice: More paths = more network redundancy

### Experiment 4: Malicious Detection Challenge
- Click **▶ Start** without revealing spy
- Try to guess which nodes are malicious based on trust colors
- Pause and check your guess against **👁 Reveal Spy**
- Score yourself!

---

## 📱 Mobile Use

The simulation works on phones/tablets too!
- Smaller nodes and matrices to fit screen
- All buttons responsive to touch
- Event log scrollable with finger swipe
- Try it on your smartphone!

---

## ⌨️ Keyboard Shortcuts (Future)
Coming in v2.0:
- `S` = Start
- `P` = Pause
- `R` = Reset
- `M` = Toggle MST
- `A` = Show A² Matrix
- `V` = Reveal Spy

---

## 💡 Pro Tips

1. **Pause to Examine:** Click ⏸ to pause anytime and examine the matrix/graph details
2. **Speed Testing:** Use 5× speed to see multiple simulations back-to-back
3. **Multiple Runs:** Reset and run again - different nodes are malicious each time!
4. **Screenshot:** Capture the MST visualization for reports/presentations
5. **Event Log Export:** Right-click event log and save as text for documentation

---

## 🎓 For Students/Educators

### Classroom Use
- **Demo:** Show how graph algorithms solve real problems
- **Assignment:** Have students predict which node will be isolated before it happens
- **Project:** Extend with Kruskal's algorithm or Laplacian matrix computation
- **Discussion:** How could this system prevent actual drone network attacks?

### Assignment Ideas
1. "Which node is isolated first? Why?" (Analyze trust formula)
2. "What's the MST cost? Is it optimal?" (Verify Prim's algorithm)
3. "How many 2-hop paths exist?" (Analyze A² matrix)
4. "Design a better trust formula" (Modify formula for your use case)

---

## 📚 Learn More

Open `README.md` in this folder for:
- Complete graph theory explanation
- Algorithm pseudocode
- Research paper references
- Architecture details
- Advanced customization

---

## 🚀 Next Steps

1. ✅ **Run the simulation** - Watch it work
2. ✅ **Play with controls** - Experiment with buttons
3. ✅ **Read the matrices** - Understand the data
4. ✅ **Study the code** - Open `app.js` in a text editor
5. ✅ **Modify it** - Try changing settings and see what happens
6. ✅ **Create your own** - Build a variation for your use case

---

## ❓ Questions?

- Check `README.md` for detailed documentation
- Review `app.js` comments for implementation details
- Read the Event Log for what's happening at each step
- Experiment! The best way to learn is by trying

---

**Enjoy catching spy drones and learning graph theory! 🚁✨**
