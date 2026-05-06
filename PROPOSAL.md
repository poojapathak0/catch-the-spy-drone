# Graph Theory Project Proposal

## Catch the Spy Drone

### A Graph-Theoretic Simulation of Node Trust and Network Connectivity

---

### 1. Introduction

Modern communication systems often operate as distributed networks where each node interacts with nearby nodes. A practical example of such a system is a network of drones (UAVs), where each drone can be represented as a vertex and communication links as edges.

This project, titled **"Catch the Spy Drone"**, presents a graph-theoretic simulation of such a network. The focus is not on routing algorithms, but on applying core graph theory concepts such as graph representation, adjacency matrices, connectivity, cut-vertices, and spanning trees.

The system models a dynamic graph in which some nodes behave abnormally. These nodes are detected using a trust-based mechanism and are removed from the graph. The structure of the graph is then updated and analyzed using classical graph algorithms.

---

### 2. Objectives

The main objectives of this project are:

* To represent a network as a weighted undirected graph
* To implement and visualize an adjacency matrix representation
* To simulate node behavior and compute trust values
* To identify and remove low-trust (malicious) nodes from the graph
* To analyze graph connectivity after node removal
* To demonstrate the concept of cut-vertices in a dynamic graph
* To construct a Minimum Spanning Tree using Prim's Algorithm
* To compute and visualize matrix powers (A²) for path analysis

---

### 3. Problem Statement

In a graph representing a distributed system, some vertices may behave abnormally and affect the overall structure of the network. The challenge is to:

* Identify such vertices based on observed behavior
* Remove them from the graph
* Maintain connectivity among remaining vertices
* Analyze how the graph structure changes over time

This project solves the problem using graph-theoretic techniques without relying on routing protocols.

---

### 4. Methodology

The project is implemented as an interactive simulation with the following steps:

1. **Graph Construction**

   * Nodes are placed randomly
   * Edges are created based on distance
   * Graph stored as adjacency list and matrix

2. **Simulation of Node Behavior**

   * Normal nodes behave consistently
   * Malicious nodes behave irregularly
   * Trust values are updated over time

3. **Node Evaluation and Removal**

   * Nodes with low trust are identified
   * Such nodes are removed (cut-vertex concept)
   * Corresponding edges are deleted

4. **Graph Analysis**

   * Connectivity is checked using BFS/DFS
   * Graph structure is updated dynamically

5. **Spanning Tree Construction**

   * Prim's Algorithm is applied
   * Minimum Spanning Tree is visualized

6. **Matrix Operations**

   * Adjacency matrix is displayed
   * A² is computed to analyze 2-step paths

---

### 5. Graph Theory Concepts Used

This project directly applies the following concepts:

* Graph representation ( G(V, E) )
* Weighted undirected graphs
* Adjacency matrix
* Node degree
* Connectivity and components
* Cut-vertices and node removal
* Minimum Spanning Tree (Prim's Algorithm)
* Matrix powers (A²)

---

### 6. Tools and Technologies

* Programming Language: JavaScript (ES6)
* Interface: HTML5, CSS3
* Visualization: HTML5 Canvas
* Development Tool: Visual Studio Code

---

### 7. Expected Outcomes

* A working simulation of a dynamic graph
* Visual demonstration of node removal and connectivity changes
* Real-time adjacency matrix updates
* Visualization of Minimum Spanning Tree
* Demonstration of matrix powers for path analysis

---

### 8. Conclusion

This project demonstrates how core graph theory concepts can be applied to analyze and maintain the structure of a dynamic network. By focusing on graph representation, connectivity, and structural changes, it provides a clear and practical understanding of fundamental topics in Graph Theory.

---
