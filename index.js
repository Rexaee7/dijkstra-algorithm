const graph2 = {
  start: { a: 6, b: 2 },
  a: { fin: 1 },
  b: { a: 3, fin: 5 },
  fin: {}
};

const costs = { a: 6, b: 2, fin: Infinity };
const parents = { a: "start", b: "start", fin: null };
const processed = [];

function findLowestCostNode(costs) {
  let lowestCost = Infinity;
  let lowestCostNode = null;

  for (let node in costs) {
    let cost = costs[node];
    if (cost < lowestCost && !processed.includes(node)) {
      lowestCost = cost;
      lowestCostNode = node;
    }
  }
  return lowestCostNode;
}

let node = findLowestCostNode(costs);
while (node !== null) {
  let cost = costs[node];
  let neighbors = graph2[node];
  for (let n in neighbors) {
    let newCost = cost + neighbors[n];
    if (costs[n] > newCost) {
      costs[n] = newCost;
      parents[n] = node;
    }
  }
  processed.push(node);
  node = findLowestCostNode(costs);
}

console.log("Dijkstra’s shortest path cost →", costs.fin); // → 6