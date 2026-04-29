export function knightTravalis() {
    
    function graph() {
        let my2dArr = [];
        
        for (let i = 0; i < 8; i++) {
            my2dArr[i] = []
            
            for (let j = 0; j < 8; j++) {
                my2dArr[i][j] = vertex(i, j);
            }
        }
        
        return my2dArr;
    }

    function vertex(i, j) {
        return {
            row: i,
            col: j
        }
    }

    function moveValidator(vertex) {
        let validMoves = [];
        let offsets = potentialKnightMoves();

        for (let newCoordinates of offsets) {
            let newRow = vertex.row + newCoordinates.row;
            let newCol = vertex.col + newCoordinates.col;

            if (inBounds(newRow, newCol)) {
                validMoves.push(my2dArr[newRow][newCol]);
            }
        }
        return validMoves;
    }

    function buildAdjacencyList() {
        let map = new Map();

        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 8; j++) {
                let currentVertex = my2dArr[i][j];
                map.set(currentVertex, moveValidator(currentVertex));
            }
        }

        return map;
    }

    function buildPredecessorMap() {
        let preMap = new Map();
        return preMap;
    }

    function visitedMap() {
        let map = new Map();
        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 88; j++) {
                let currentVertex = my2dArr[i][j];
                map.set(currentVertex, false);
            }
        }

        return map;
    }

    function inBounds(i, j) {
        if (i >= 0 && i < 8 && j >= 0 && j < 8) {
            return true
        }
        return false;
    }

    function potentialKnightMoves() {
        let offsets = [
            { row: 2, col: 1 }, { row: 2, col: -1 },
            { row: 1, col: 2 }, { row: -1, col: 2 },
            { row: -2, col: 1 }, { row: -2, col: -1 },
            { row: 1, col: -2 }, { row: -1, col: -2 }
        ]

        return offsets;
    }

    function knightMoves(start, target) {
        if(start.row < 0 || start.row > 7 || start.col < 0 || start.col > 7 || target.row < 0 || target.row > 7 || target.col < 0 || target.col > 7) {
            throw RangeError("Vertex rows and columns can only range from 0 to 7!");
        }

        let preMap = buildPredecessorMap();
        let realStart = my2dArr[start.row][start.col];
        let realTarget = my2dArr[target.row][target.col];
        let shortestPath = [];

        if (start === target) {
            return shortestPath.push(start);
        }

        let queue = [];
        marked.set(realStart, true);
        queue.push(realStart);

        while (queue.length > 0) {
            let currentVertex = queue.shift();

            if (currentVertex === realTarget) {
                break;
            }

            let neighbours = adjList.get(currentVertex);

            for (let vertex of neighbours) {
                if (!marked.get(vertex)) {
                    marked.set(vertex, true);
                    preMap.set(vertex, currentVertex);
                    queue.push(vertex);
                }
            }

        }

        
        let current = realTarget;

        while (current !== realStart) {
            shortestPath.push(current);
            current = preMap.get(current);
        }

        shortestPath.push(realStart);

        return shortestPath.reverse();
    }

    let my2dArr = graph();
    let marked = visitedMap();
    let adjList = buildAdjacencyList();

    return {
        knightMoves,
        vertex
    }

}






