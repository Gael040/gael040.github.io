'use strict';

// Drawing and navigation share the same obstacle geometry. All movement uses
// this clearance map, including keyboard input and automatically planned routes.
class ForestNavigation {
  constructor(width, height, body = { left: 12, right: 12, top: 25, bottom: 17 }) {
    this.width = width;
    this.height = height;
    this.body = body;
    this.obstacles = [];
    this.mask = new Uint8Array(width * height);
    this.step = 6;
    this.columns = Math.ceil(width / this.step);
    this.rows = Math.ceil(height / this.step);
  }

  add(x, y, width, height, kind) {
    this.obstacles.push({ x, y, width, height, kind });
  }

  build() {
    this.mask.fill(0);
    const paint = (left, top, right, bottom) => {
      const x0 = Math.max(0, Math.floor(left));
      const x1 = Math.min(this.width, Math.ceil(right));
      for (let y = Math.max(0, Math.floor(top)); y < Math.min(this.height, Math.ceil(bottom)); y++) {
        this.mask.fill(1, y * this.width + x0, y * this.width + x1);
      }
    };
    paint(0, 0, this.width, 65 + this.body.top);
    paint(0, 538 - this.body.bottom, this.width, this.height);
    paint(0, 0, 112 + this.body.left, this.height);
    paint(850 - this.body.right, 0, this.width, this.height);
    for (const obstacle of this.obstacles) {
      paint(obstacle.x - this.body.right, obstacle.y - this.body.bottom,
        obstacle.x + obstacle.width + this.body.left,
        obstacle.y + obstacle.height + this.body.top);
    }
  }

  blocked(x, y) {
    x = Math.round(x * 1e7) / 1e7;
    y = Math.round(y * 1e7) / 1e7;
    return !Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0 ||
      x >= this.width || y >= this.height || this.mask[Math.floor(y) * this.width + Math.floor(x)] === 1;
  }

  clear(a, b) {
    a = { x: Math.round(a.x * 1e7) / 1e7, y: Math.round(a.y * 1e7) / 1e7 };
    b = { x: Math.round(b.x * 1e7) / 1e7, y: Math.round(b.y * 1e7) / 1e7 };
    if (this.blocked(a.x, a.y) || this.blocked(b.x, b.y)) return false;
    // Traverse every touched pixel cell, including both sides of a diagonal
    // corner. Fixed-distance sampling can miss a thin sliver of an obstacle.
    let x = Math.floor(a.x), y = Math.floor(a.y);
    const endX = Math.floor(b.x), endY = Math.floor(b.y);
    const dx = b.x - a.x, dy = b.y - a.y;
    const sx = Math.sign(dx), sy = Math.sign(dy);
    const tx = dx ? 1 / Math.abs(dx) : Infinity;
    const ty = dy ? 1 / Math.abs(dy) : Infinity;
    let nextX = dx ? (dx > 0 ? x + 1 - a.x : a.x - x) * tx : Infinity;
    let nextY = dy ? (dy > 0 ? y + 1 - a.y : a.y - y) * ty : Infinity;
    while (x !== endX || y !== endY) {
      if (x === endX) nextX = Infinity;
      if (y === endY) nextY = Infinity;
      if (nextX + 1e-9 < nextY) { x += sx; nextX += tx; }
      else if (nextY + 1e-9 < nextX) { y += sy; nextY += ty; }
      else {
        if (this.blocked(x + sx, y) || this.blocked(x, y + sy)) return false;
        x += sx; y += sy; nextX += tx; nextY += ty;
      }
      if (this.blocked(x, y)) return false;
    }
    return true;
  }

  // Substeps prevent tunneling; resolving axes separately lets the character
  // slide along an edge without clipping through it or getting stuck diagonally.
  move(position, dx, dy) {
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
    let moved = false;
    for (let i = 0; i < steps; i++) {
      if (this.clear(position, { x: position.x + dx / steps, y: position.y + dy / steps })) {
        position.x += dx / steps; position.y += dy / steps;
        moved = moved || dx !== 0 || dy !== 0;
        continue;
      }
      if (this.clear(position, { x: position.x + dx / steps, y: position.y })) {
        position.x += dx / steps; moved = moved || dx !== 0;
      }
      if (this.clear(position, { x: position.x, y: position.y + dy / steps })) {
        position.y += dy / steps; moved = moved || dy !== 0;
      }
    }
    return moved;
  }

  point(index) {
    return { x: (index % this.columns) * this.step + 3, y: Math.floor(index / this.columns) * this.step + 3 };
  }

  connector(point) {
    const column = Math.round((point.x - 3) / this.step);
    const row = Math.round((point.y - 3) / this.step);
    const options = [];
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const x = column + dx, y = row + dy;
      if (x < 0 || y < 0 || x >= this.columns || y >= this.rows) continue;
      const index = y * this.columns + x, node = this.point(index);
      options.push({ index, node, distance: Math.hypot(point.x - node.x, point.y - node.y) });
    }
    options.sort((a, b) => a.distance - b.distance);
    return options.find(option => this.clear(point, option.node))?.index ?? -1;
  }

  route(start, goal) {
    if (this.blocked(start.x, start.y) || this.blocked(goal.x, goal.y)) return [];
    if (this.clear(start, goal)) return [{ x: goal.x, y: goal.y }];
    const first = this.connector(start), last = this.connector(goal);
    if (first < 0 || last < 0) return [];
    const size = this.columns * this.rows;
    const costs = new Float64Array(size).fill(Infinity);
    const parents = new Int32Array(size).fill(-1);
    const closed = new Uint8Array(size);
    const heap = [];
    const push = entry => {
      heap.push(entry);
      let index = heap.length - 1;
      while (index > 0) {
        const parent = (index - 1) >> 1;
        if (heap[parent].priority <= entry.priority) break;
        heap[index] = heap[parent]; index = parent;
      }
      heap[index] = entry;
    };
    const pop = () => {
      const firstEntry = heap[0], tail = heap.pop();
      if (heap.length) {
        let index = 0;
        while (index * 2 + 1 < heap.length) {
          let child = index * 2 + 1;
          if (child + 1 < heap.length && heap[child + 1].priority < heap[child].priority) child++;
          if (heap[child].priority >= tail.priority) break;
          heap[index] = heap[child]; index = child;
        }
        heap[index] = tail;
      }
      return firstEntry;
    };
    const heuristic = index => {
      const point = this.point(index);
      return Math.hypot(point.x - goal.x, point.y - goal.y);
    };
    costs[first] = 0; push({ index: first, priority: heuristic(first) });
    while (heap.length) {
      const current = pop().index;
      if (closed[current]) continue;
      if (current === last) {
        const points = [{ x: goal.x, y: goal.y }];
        for (let index = last; index !== -1; index = parents[index]) points.push(this.point(index));
        points.push({ x: start.x, y: start.y }); points.reverse();
        const result = [];
        let anchor = 0;
        while (anchor < points.length - 1) {
          let next = points.length - 1;
          while (next > anchor + 1 && !this.clear(points[anchor], points[next])) next--;
          result.push(points[next]); anchor = next;
        }
        return result;
      }
      closed[current] = 1;
      const point = this.point(current), column = current % this.columns, row = Math.floor(current / this.columns);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if ((!dx && !dy) || column + dx < 0 || column + dx >= this.columns || row + dy < 0 || row + dy >= this.rows) continue;
        const index = current + dy * this.columns + dx;
        if (closed[index]) continue;
        const node = this.point(index), cost = costs[current] + Math.hypot(dx, dy) * this.step;
        if (cost >= costs[index] || !this.clear(point, node)) continue;
        costs[index] = cost; parents[index] = current;
        push({ index, priority: cost + heuristic(index) });
      }
    }
    return [];
  }
}
