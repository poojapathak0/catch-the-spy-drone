class DroneNetworkSimulation {
    constructor() {
        this.canvas = document.getElementById('graphCanvas');
        this.ctx = this.canvas.getContext('2d');

        this.nodes = [];
        this.edges = [];
        this.adjacencyMatrix = [];
        this.trustScores = [];
        this.packetCounts = { sent: {}, delivered: {} };
        this.maliciousNodes = new Set();
        this.isolatedNodes = new Set();

        this.timeStep = 0;
        this.isRunning = false;
        this.speed = 1;
        this.showMST = false;
        this.mstEdges = new Set();
        this.mstWeight = 0;
        this.articulationPoints = new Set();
        this.bridgeEdges = new Set();
        this.biconnectedComponents = [];
        this.analysisSummary = {
            componentCount: 0,
            largestComponent: 0,
            activeNodes: 0
        };

        this.canvasWidth = 700;
        this.canvasHeight = 500;
        this.maxRange = 180;
        this.trustThreshold = 0.50;
        this.numNodes = 12;

        this.eventLog = [];
        this.maxLogEntries = 100;

        this.animationFrameId = null;
        this.lastUpdateTime = 0;
        this.updateInterval = 1000;

        this.initialize();
        this.setupEventListeners();
    }

    initialize() {
        this.generateNodes();
        this.generateEdges();
        this.buildAdjacencyMatrix();
        this.initializeTrustScores();
        this.selectMaliciousNodes();
        this.analyzeGraphStructure();
        this.render();
        this.updateUI();
    }

    generateNodes() {
        this.nodes = [];
        for (let i = 0; i < this.numNodes; i++) {
            this.nodes.push({
                id: i,
                x: Math.random() * (this.canvasWidth - 40) + 20,
                y: Math.random() * (this.canvasHeight - 40) + 20,
                radius: 12,
                degree: 0
            });
        }
    }

    generateEdges() {
        this.edges = [];
        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                const dist = this.distance(this.nodes[i], this.nodes[j]);
                if (dist <= this.maxRange) {
                    this.edges.push({
                        from: i,
                        to: j,
                        weight: Math.round(dist * 10) / 10
                    });
                }
            }
        }
    }

    buildAdjacencyMatrix() {
        this.adjacencyMatrix = Array(this.numNodes)
            .fill(null)
            .map(() => Array(this.numNodes).fill(0));

        for (const edge of this.edges) {
            this.adjacencyMatrix[edge.from][edge.to] = edge.weight;
            this.adjacencyMatrix[edge.to][edge.from] = edge.weight;
        }

        this.updateNodeDegrees();
    }

    updateNodeDegrees() {
        for (let i = 0; i < this.numNodes; i++) {
            let degree = 0;
            for (let j = 0; j < this.numNodes; j++) {
                if (this.adjacencyMatrix[i][j] > 0) degree++;
            }
            this.nodes[i].degree = degree;
        }
    }

    initializeTrustScores() {
        this.trustScores = Array(this.numNodes).fill(1.0);
        this.packetCounts.sent = {};
        this.packetCounts.delivered = {};
        for (let i = 0; i < this.numNodes; i++) {
            this.packetCounts.sent[i] = 0;
            this.packetCounts.delivered[i] = 0;
        }
    }

    selectMaliciousNodes() {
        this.maliciousNodes.clear();
        const numMalicious = Math.random() < 0.5 ? 1 : 2;
        while (this.maliciousNodes.size < numMalicious) {
            const nodeId = Math.floor(Math.random() * this.numNodes);
            this.maliciousNodes.add(nodeId);
        }
    }

    distance(p1, p2) {
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    simulateTimeStep() {
        if (!this.isRunning) return;

        this.timeStep++;

        for (let i = 0; i < this.numNodes; i++) {
            if (this.isolatedNodes.has(i)) continue;

            const deliveryRate = this.maliciousNodes.has(i) ?
                0.4 + Math.random() * 0.2 : 0.95;

            this.packetCounts.sent[i]++;
            if (Math.random() < deliveryRate) {
                this.packetCounts.delivered[i]++;
            }
        }

        this.updateTrustScores();
        this.checkAndIsolateMalicious();
        this.analyzeGraphStructure();
        this.render();
        this.updateUI();
    }

    updateTrustScores() {
        for (let i = 0; i < this.numNodes; i++) {
            if (this.isolatedNodes.has(i)) {
                this.trustScores[i] = 0;
                continue;
            }

            const sent = this.packetCounts.sent[i];
            const delivered = this.packetCounts.delivered[i];
            const deliveryRate = sent > 0 ? delivered / sent : 1.0;

            const neighbors = this.getActiveNeighbors(i);
            const neighborTrust = neighbors.length > 0
                ? neighbors.reduce((sum, neighbor) => sum + this.trustScores[neighbor], 0) / neighbors.length
                : this.trustScores[i];
            const structuralPressure = this.articulationPoints.has(i) ? 0.88 : 1.0;
            const bridgePressure = neighbors.some(neighbor => this.isBridge(i, neighbor)) ? 0.92 : 1.0;

            const observedTrust = 0.5 * deliveryRate + 0.25 * neighborTrust + 0.25 * this.trustScores[i];
            const newTrust = Math.max(0, Math.min(1, observedTrust * structuralPressure * bridgePressure));
            const oldTrust = this.trustScores[i];
            this.trustScores[i] = newTrust;

            if (Math.abs(newTrust - oldTrust) > 0.05) {
                this.logEvent(`Node ${i}: trust → ${newTrust.toFixed(3)}`, 'warning');
            }
        }
    }

    checkAndIsolateMalicious() {
        for (let i = 0; i < this.numNodes; i++) {
            if (!this.isolatedNodes.has(i) && this.trustScores[i] < this.trustThreshold) {
                this.isolateNode(i);
            }
        }
    }

    getActiveNodes() {
        const activeNodes = [];
        for (let i = 0; i < this.numNodes; i++) {
            if (!this.isolatedNodes.has(i)) {
                activeNodes.push(i);
            }
        }
        return activeNodes;
    }

    getActiveNeighbors(nodeId) {
        const neighbors = [];
        for (let i = 0; i < this.numNodes; i++) {
            if (!this.isolatedNodes.has(i) && this.adjacencyMatrix[nodeId][i] > 0) {
                neighbors.push(i);
            }
        }
        return neighbors;
    }

    isBridge(u, v) {
        const key = u < v ? `${u}-${v}` : `${v}-${u}`;
        return this.bridgeEdges.has(key);
    }

    analyzeGraphStructure() {
        const activeNodes = this.getActiveNodes();
        const activeSet = new Set(activeNodes);
        const visited = new Set();
        const tin = Array(this.numNodes).fill(-1);
        const low = Array(this.numNodes).fill(-1);
        const edgeStack = [];
        const articulationPoints = new Set();
        const bridgeEdges = new Set();
        const biconnectedComponents = [];
        let timer = 0;

        const flushComponent = (stopKey = null) => {
            if (edgeStack.length === 0) {
                return;
            }

            const componentEdges = [];
            while (edgeStack.length > 0) {
                const edge = edgeStack.pop();
                componentEdges.push(edge);
                if (stopKey && edge.key === stopKey) {
                    break;
                }
            }

            const componentNodes = new Set();
            for (const edge of componentEdges) {
                componentNodes.add(edge.u);
                componentNodes.add(edge.v);
            }

            if (componentNodes.size > 0) {
                biconnectedComponents.push({
                    nodes: Array.from(componentNodes),
                    edges: componentEdges.map(edge => edge.key)
                });
            }
        };

        const dfs = (node, parent = -1) => {
            visited.add(node);
            tin[node] = low[node] = timer++;
            let children = 0;

            for (let neighbor = 0; neighbor < this.numNodes; neighbor++) {
                if (!activeSet.has(neighbor) || this.adjacencyMatrix[node][neighbor] <= 0) {
                    continue;
                }

                if (neighbor === parent) {
                    continue;
                }

                const key = node < neighbor ? `${node}-${neighbor}` : `${neighbor}-${node}`;

                if (visited.has(neighbor)) {
                    if (tin[neighbor] < tin[node]) {
                        low[node] = Math.min(low[node], tin[neighbor]);
                        edgeStack.push({ u: node, v: neighbor, key });
                    }
                } else {
                    edgeStack.push({ u: node, v: neighbor, key });
                    dfs(neighbor, node);
                    low[node] = Math.min(low[node], low[neighbor]);
                    children++;

                    if (low[neighbor] >= tin[node]) {
                        if (parent !== -1 || children > 1) {
                            articulationPoints.add(node);
                        }
                        flushComponent(key);
                    }

                    if (low[neighbor] > tin[node]) {
                        bridgeEdges.add(key);
                    }
                }
            }

            if (parent === -1 && children > 1) {
                articulationPoints.add(node);
            }
        };

        for (const node of activeNodes) {
            if (!visited.has(node)) {
                const edgesBefore = edgeStack.length;
                dfs(node);
                if (edgeStack.length > edgesBefore) {
                    flushComponent();
                }
            }
        }

        this.articulationPoints = articulationPoints;
        this.bridgeEdges = bridgeEdges;
        this.biconnectedComponents = biconnectedComponents;

        const components = this.getConnectedComponents();
        this.analysisSummary = {
            componentCount: components.length,
            largestComponent: components.reduce((max, component) => Math.max(max, component.length), 0),
            activeNodes: activeNodes.length
        };
    }

    isolateNode(nodeId) {
        if (this.isolatedNodes.has(nodeId)) return;

        this.isolatedNodes.add(nodeId);

        for (let i = 0; i < this.numNodes; i++) {
            this.adjacencyMatrix[nodeId][i] = 0;
            this.adjacencyMatrix[i][nodeId] = 0;
        }

        this.edges = this.edges.filter(e => e.from !== nodeId && e.to !== nodeId);

        const isMalicious = this.maliciousNodes.has(nodeId);
        const message = isMalicious ?
            `🎯 DETECTED: Node ${nodeId} isolated as SPY DRONE!` :
            `⚠️ Node ${nodeId} isolated (trust < ${this.trustThreshold})`;

        this.logEvent(message, isMalicious ? 'danger' : 'warning');

        this.updateNodeDegrees();

        if (this.getConnectedComponents().length > 1) {
            this.reconnectGraph();
            this.logEvent('⚡ Graph reconnected with nearest-neighbor heuristic', 'success');
        }

        this.analyzeGraphStructure();
    }

    getConnectedComponents() {
        const visited = new Set();
        const components = [];

        for (let i = 0; i < this.numNodes; i++) {
            if (visited.has(i) || this.isolatedNodes.has(i)) continue;

            const component = [];
            const queue = [i];

            while (queue.length > 0) {
                const node = queue.shift();
                if (visited.has(node)) continue;

                visited.add(node);
                component.push(node);

                for (let j = 0; j < this.numNodes; j++) {
                    if (!visited.has(j) && this.adjacencyMatrix[node][j] > 0) {
                        queue.push(j);
                    }
                }
            }

            if (component.length > 0) {
                components.push(component);
            }
        }

        return components;
    }

    reconnectGraph() {
        const components = this.getConnectedComponents();
        if (components.length <= 1) return;

        for (let c = 1; c < components.length; c++) {
            let minDist = Infinity;
            let best = { from: 0, to: 0 };

            for (const i of components[0]) {
                for (const j of components[c]) {
                    const dist = this.distance(this.nodes[i], this.nodes[j]);
                    if (dist < minDist) {
                        minDist = dist;
                        best = { from: i, to: j };
                    }
                }
            }

            this.adjacencyMatrix[best.from][best.to] = minDist;
            this.adjacencyMatrix[best.to][best.from] = minDist;
            this.edges.push({
                from: best.from,
                to: best.to,
                weight: minDist
            });
        }

        this.buildAdjacencyMatrix();
        this.analyzeGraphStructure();
    }

    computeMST() {
        const activeNodes = this.getActiveNodes();

        if (activeNodes.length === 0) {
            this.mstEdges.clear();
            this.mstWeight = 0;
            return;
        }

        const mst = [];
        const inMST = new Set([activeNodes[0]]);

        while (inMST.size < activeNodes.length) {
            let minEdge = null;
            let minWeight = Infinity;

            for (const u of inMST) {
                for (const v of activeNodes) {
                    if (!inMST.has(v) && this.adjacencyMatrix[u][v] > 0) {
                        if (this.adjacencyMatrix[u][v] < minWeight) {
                            minWeight = this.adjacencyMatrix[u][v];
                            minEdge = { from: u, to: v, weight: minWeight };
                        }
                    }
                }
            }

            if (!minEdge) break;

            mst.push(minEdge);
            inMST.add(minEdge.to);
        }

        this.mstEdges.clear();
        this.mstWeight = 0;
        for (const edge of mst) {
            const key = edge.from < edge.to ?
                `${edge.from}-${edge.to}` : `${edge.to}-${edge.from}`;
            this.mstEdges.add(key);
            this.mstWeight += edge.weight;
        }

        this.logEvent(`MST computed: weight = ${this.mstWeight.toFixed(1)}`, 'success');
    }

    computeA2Matrix() {
        const result = Array(this.numNodes)
            .fill(null)
            .map(() => Array(this.numNodes).fill(0));

        for (let i = 0; i < this.numNodes; i++) {
            for (let j = 0; j < this.numNodes; j++) {
                for (let k = 0; k < this.numNodes; k++) {
                    result[i][j] += this.adjacencyMatrix[i][k] * this.adjacencyMatrix[k][j];
                }
            }
        }

        return result;
    }

    render() {
        this.ctx.fillStyle = '#0f172a';
        this.ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);

        this.renderEdges();
        this.renderNodes();
    }

    renderEdges() {
        for (const edge of this.edges) {
            const from = this.nodes[edge.from];
            const to = this.nodes[edge.to];
            const key = edge.from < edge.to ?
                `${edge.from}-${edge.to}` : `${edge.to}-${edge.from}`;
            const isBridge = this.bridgeEdges.has(key);

            this.ctx.strokeStyle = isBridge ? '#f97316' : '#64748b';
            this.ctx.lineWidth = isBridge ? 3 : 1.5;
            this.ctx.setLineDash(isBridge ? [8, 5] : []);

            if (this.showMST) {
                if (this.mstEdges.has(key)) {
                    this.ctx.strokeStyle = '#06b6d4';
                    this.ctx.lineWidth = 3;
                    this.ctx.setLineDash([]);
                }
            }

            this.ctx.beginPath();
            this.ctx.moveTo(from.x, from.y);
            this.ctx.lineTo(to.x, to.y);
            this.ctx.stroke();
            this.ctx.setLineDash([]);
        }
    }

    renderNodes() {
        for (const node of this.nodes) {
            const isIsolated = this.isolatedNodes.has(node.id);
            const isMalicious = this.maliciousNodes.has(node.id);
            const isArticulationPoint = this.articulationPoints.has(node.id);
            const trust = this.trustScores[node.id];

            if (isIsolated) {
                this.ctx.fillStyle = '#475569';
                this.ctx.globalAlpha = 0.4;
            } else {
                const hue = trust < 0.5 ? 0 : trust < 0.7 ? 40 : 120;
                const saturation = Math.max(30, Math.min(100, trust * 100));
                const lightness = trust < 0.5 ? 40 : 50;
                this.ctx.fillStyle = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
                this.ctx.globalAlpha = 1;
            }

            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.strokeStyle = isMalicious && !isIsolated ? '#ef4444' : '#2563eb';
            this.ctx.lineWidth = isArticulationPoint && !isIsolated ? 4 : isMalicious && !isIsolated ? 3 : 2;
            this.ctx.stroke();

            if (isArticulationPoint && !isIsolated) {
                this.ctx.strokeStyle = '#f97316';
                this.ctx.lineWidth = 2;
                this.ctx.beginPath();
                this.ctx.arc(node.x, node.y, node.radius + 6, 0, Math.PI * 2);
                this.ctx.stroke();
            }

            if (isIsolated) {
                this.ctx.strokeStyle = '#ef4444';
                this.ctx.lineWidth = 2;
                this.ctx.beginPath();
                this.ctx.moveTo(node.x - 8, node.y - 8);
                this.ctx.lineTo(node.x + 8, node.y + 8);
                this.ctx.moveTo(node.x + 8, node.y - 8);
                this.ctx.lineTo(node.x - 8, node.y + 8);
                this.ctx.stroke();
            }

            this.ctx.globalAlpha = 1;
            this.ctx.fillStyle = '#f1f5f9';
            this.ctx.font = 'bold 10px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(node.id.toString(), node.x, node.y);
        }
    }

    logEvent(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        this.eventLog.unshift({ message, type, timestamp });

        if (this.eventLog.length > this.maxLogEntries) {
            this.eventLog.pop();
        }

        this.updateEventLog();
    }

    updateEventLog() {
        const logElement = document.getElementById('eventLog');
        logElement.innerHTML = this.eventLog.map(entry =>
            `<div class="log-entry ${entry.type}">
                <span class="log-time">${entry.timestamp}</span>
                <span class="log-message">${entry.message}</span>
            </div>`
        ).join('');
        logElement.scrollTop = 0;
    }

    updateUI() {
        document.getElementById('timeStep').textContent = this.timeStep;
        document.getElementById('simState').textContent = this.isRunning ? 'Running' : 'Idle';
        document.getElementById('nodeCount').textContent = `Nodes: ${this.numNodes - this.isolatedNodes.size}/${this.numNodes}`;
        document.getElementById('edgeCount').textContent = `Edges: ${this.edges.length}`;
        document.getElementById('maliciousCount').textContent =
            this.maliciousNodes.size === 0 ? 'Pending Detection' :
            `${this.maliciousNodes.size} detected`;
        document.getElementById('mstWeight').textContent =
            this.showMST ? this.mstWeight.toFixed(1) : '-';

        const connected = this.getConnectedComponents().length === 1 ? 'Connected' : 'Disconnected';
        document.getElementById('connectivity').textContent = `Connectivity: ${connected}`;

        this.updateStructuralAnalysisPanel();
        this.updateTrustBars();
        this.updateAdjacencyMatrix();
    }

    updateStructuralAnalysisPanel() {
        const summaryContainer = document.getElementById('analysisSummary');
        const articulationContainer = document.getElementById('articulationList');
        const bridgesContainer = document.getElementById('bridgeList');
        const bccContainer = document.getElementById('biconnectedList');

        if (!summaryContainer || !articulationContainer || !bridgesContainer || !bccContainer) {
            return;
        }

        const components = this.getConnectedComponents();
        const connected = components.length === 1 && this.analysisSummary.activeNodes > 0;
        const averageDegree = this.analysisSummary.activeNodes > 0
            ? this.nodes
                .filter(node => !this.isolatedNodes.has(node.id))
                .reduce((sum, node) => sum + node.degree, 0) / this.analysisSummary.activeNodes
            : 0;

        summaryContainer.innerHTML = `
            <div class="analysis-stat"><span>Connectivity</span><strong>${connected ? 'Connected' : 'Disconnected'}</strong></div>
            <div class="analysis-stat"><span>Components</span><strong>${this.analysisSummary.componentCount}</strong></div>
            <div class="analysis-stat"><span>Largest Component</span><strong>${this.analysisSummary.largestComponent}</strong></div>
            <div class="analysis-stat"><span>Articulation Points</span><strong>${this.articulationPoints.size}</strong></div>
            <div class="analysis-stat"><span>Bridges</span><strong>${this.bridgeEdges.size}</strong></div>
            <div class="analysis-stat"><span>Avg. Degree</span><strong>${averageDegree.toFixed(2)}</strong></div>
        `;

        articulationContainer.innerHTML = this.articulationPoints.size > 0
            ? Array.from(this.articulationPoints).sort((a, b) => a - b).map(node => `<span class="chip chip-alert">Node ${node}</span>`).join('')
            : '<span class="chip chip-neutral">None</span>';

        bridgesContainer.innerHTML = this.bridgeEdges.size > 0
            ? Array.from(this.bridgeEdges).sort().map(edge => `<span class="chip chip-bridge">${edge}</span>`).join('')
            : '<span class="chip chip-neutral">None</span>';

        bccContainer.innerHTML = this.biconnectedComponents.length > 0
            ? this.biconnectedComponents.map((component, index) => {
                const nodes = component.nodes.slice().sort((a, b) => a - b).join(', ');
                return `<div class="bcc-item"><strong>Component ${index + 1}</strong><span>${nodes}</span></div>`;
            }).join('')
            : '<div class="bcc-item"><strong>No biconnected structure</strong><span>Graph is empty or fully isolated.</span></div>';

        document.getElementById('connectivity').textContent = `Connectivity: ${connected ? 'Connected' : 'Disconnected'}`;
    }

    updateTrustBars() {
        const container = document.getElementById('trustBars');
        container.innerHTML = '';

        for (let i = 0; i < this.numNodes; i++) {
            const trust = this.trustScores[i];
            const isIsolated = this.isolatedNodes.has(i);
            const isMalicious = this.maliciousNodes.has(i);

            const html = `
                <div class="trust-bar-item ${isIsolated ? 'node-isolated' : ''} ${isMalicious ? 'node-malicious' : ''}">
                    <div class="trust-bar-label">Node ${i}</div>
                    <div class="trust-bar">
                        <div class="trust-fill" style="width: ${Math.max(0, trust * 100)}%;
                            background: ${isIsolated ? '#64748b' : 'linear-gradient(90deg, #ef4444, #f59e0b, #10b981)'}">
                        </div>
                    </div>
                    <div class="trust-value">${trust.toFixed(2)}</div>
                </div>
            `;
            container.innerHTML += html;
        }
    }

    updateAdjacencyMatrix() {
        const container = document.getElementById('matrixContainer');
        let html = '<table><thead><tr><th>A</th>';

        for (let i = 0; i < this.numNodes; i++) {
            html += `<th>${i}</th>`;
        }
        html += '</tr></thead><tbody>';

        for (let i = 0; i < this.numNodes; i++) {
            html += `<tr><th>${i}</th>`;

            for (let j = 0; j < this.numNodes; j++) {
                const value = this.adjacencyMatrix[i][j];
                let className = 'matrix-value-zero';

                if (value > 0) {
                    if (value > 150) className = 'matrix-value-high';
                    else if (value > 100) className = 'matrix-value-medium';
                    else className = 'matrix-value-low';
                }

                const display = value > 0 ? value.toFixed(1) : '0';
                html += `<td class="${className}">${display}</td>`;
            }
            html += '</tr>';
        }

        html += '</tbody></table>';
        container.innerHTML = html;
    }

    displayA2Matrix() {
        const a2 = this.computeA2Matrix();
        const maxValue = Math.max(...a2.flat());

        let html = '<table><thead><tr><th>A²</th>';
        for (let i = 0; i < this.numNodes; i++) {
            html += `<th>${i}</th>`;
        }
        html += '</tr></thead><tbody>';

        for (let i = 0; i < this.numNodes; i++) {
            html += `<tr><th>${i}</th>`;

            for (let j = 0; j < this.numNodes; j++) {
                const value = a2[i][j];
                let className = 'matrix-value-zero';

                if (value > 0) {
                    const ratio = value / maxValue;
                    if (ratio > 0.66) className = 'matrix-value-high';
                    else if (ratio > 0.33) className = 'matrix-value-medium';
                    else className = 'matrix-value-low';
                }

                html += `<td class="${className}">${value}</td>`;
            }
            html += '</tr>';
        }

        html += '</tbody></table>';

        const modal = document.getElementById('a2Modal');
        document.getElementById('a2ModalContainer').innerHTML = html;
        modal.style.display = 'block';
    }

    displayStructuralAnalysis() {
        this.analyzeGraphStructure();
        this.updateStructuralAnalysisPanel();
        this.render();
    }

    start() {
        if (this.isRunning) return;

        this.isRunning = true;
        document.getElementById('startBtn').disabled = true;
        document.getElementById('pauseBtn').disabled = false;
        document.getElementById('resetBtn').disabled = true;

        this.logEvent('Simulation started...', 'success');
        this.simulationLoop();
    }

    pause() {
        this.isRunning = false;
        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
        document.getElementById('resetBtn').disabled = false;

        this.logEvent('Simulation paused', 'info');
    }

    reset() {
        this.isRunning = false;
        this.timeStep = 0;
        this.showMST = false;
        this.isolatedNodes.clear();
        this.mstEdges.clear();

        this.initialize();

        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
        document.getElementById('resetBtn').disabled = false;
        document.getElementById('mstBtn').textContent = '🌳 Show MST';

        this.logEvent('Simulation reset', 'info');
    }

    toggleSpeed() {
        const speeds = [1, 2, 5];
        const currentIndex = speeds.indexOf(this.speed);
        this.speed = speeds[(currentIndex + 1) % speeds.length];

        document.getElementById('speedBtn').textContent = `⏱ Speed: ${this.speed}×`;
    }

    revealSpy() {
        const btn = document.getElementById('revealBtn');
        if (btn.textContent === '👁 Reveal Spy') {
            let message = 'Spy drone(s) at node(s): ';
            message += Array.from(this.maliciousNodes).join(', ');

            this.logEvent(message, 'danger');
            btn.textContent = '👁 Hidden';
        } else {
            btn.textContent = '👁 Reveal Spy';
        }
    }

    toggleMST() {
        if (!this.showMST) {
            this.computeMST();
            this.showMST = true;
            document.getElementById('mstBtn').textContent = '🌳 Hide MST';
            this.logEvent('MST visualization enabled', 'success');
        } else {
            this.showMST = false;
            this.mstEdges.clear();
            document.getElementById('mstBtn').textContent = '🌳 Show MST';
            this.logEvent('MST visualization disabled', 'info');
        }
        this.render();
    }

    simulationLoop() {
        const now = Date.now();

        if (now - this.lastUpdateTime >= this.updateInterval / this.speed) {
            this.simulateTimeStep();
            this.lastUpdateTime = now;
        }

        if (this.isRunning) {
            this.animationFrameId = requestAnimationFrame(() => this.simulationLoop());
        }
    }

    setupEventListeners() {
        document.getElementById('startBtn').addEventListener('click', () => this.start());
        document.getElementById('pauseBtn').addEventListener('click', () => this.pause());
        document.getElementById('resetBtn').addEventListener('click', () => this.reset());
        document.getElementById('speedBtn').addEventListener('click', () => this.toggleSpeed());
        document.getElementById('revealBtn').addEventListener('click', () => this.revealSpy());
        document.getElementById('mstBtn').addEventListener('click', () => this.toggleMST());

        document.getElementById('a2Btn').addEventListener('click', () => {
            this.displayA2Matrix();
        });

        document.getElementById('structuralBtn').addEventListener('click', () => {
            this.displayStructuralAnalysis();
        });

        document.getElementById('toggleMatrixBtn').addEventListener('click', (e) => {
            const container = document.getElementById('matrixContainer');
            const isVisible = container.style.display !== 'none';
            container.style.display = isVisible ? 'none' : 'block';
            e.target.textContent = isVisible ? 'Show' : 'Hide';
        });

        document.getElementById('toggleA2Btn').addEventListener('click', (e) => {
            const container = document.getElementById('a2Container');
            const isVisible = container.style.display !== 'none';
            container.style.display = isVisible ? 'none' : 'block';
            e.target.textContent = isVisible ? 'Show' : 'Hide';
        });

        const closeBtn = document.querySelector('.close');
        const modal = document.getElementById('a2Modal');
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new DroneNetworkSimulation();
});
