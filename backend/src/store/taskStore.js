import crypto from 'node:crypto';

export const TASK_STATUSES = Object.freeze(['pending', 'in-progress', 'completed']);
export const TASK_PRIORITIES = Object.freeze(['low', 'medium', 'high']);

const ALLOWED_SORT_FIELDS = new Set(['createdAt', 'updatedAt', 'title', 'priority', 'status']);
const PRIORITY_RANK = { low: 1, medium: 2, high: 3 };

function createInitialSeed() {
  const now = new Date().toISOString();
  return [
    {
      id: 'task-1',
      title: 'Audit Real Estate Landing Page Accessibility',
      description: 'Verify WCAG 2.1 AA contrast ratios, keyboard navigation, and landmark regions.',
      status: 'completed',
      priority: 'high',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'task-2',
      title: 'Optimize Hero & Service SVG Assets',
      description: 'Ensure all vector illustrations are lightweight and below-the-fold images lazy-load.',
      status: 'in-progress',
      priority: 'medium',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'task-3',
      title: 'Prepare Q4 Campaign Analytics Report',
      description: 'Compile conversion metrics from property inquiry landing pages for client review.',
      status: 'pending',
      priority: 'low',
      createdAt: now,
      updatedAt: now,
    },
  ];
}

class InMemoryTaskStore {
  constructor() {
    this.tasks = createInitialSeed();
  }

  reset() {
    this.tasks = createInitialSeed();
  }

  findAll({ status, priority, search, sortBy = 'createdAt', order = 'desc', page = 1, limit = 10 } = {}) {
    let results = [...this.tasks];

    if (status) {
      results = results.filter((task) => task.status === status);
    }

    if (priority) {
      results = results.filter((task) => task.priority === priority);
    }

    if (search) {
      const needle = search.toLowerCase();
      results = results.filter(
        (task) =>
          task.title.toLowerCase().includes(needle) ||
          task.description.toLowerCase().includes(needle)
      );
    }

    const safeSortField = ALLOWED_SORT_FIELDS.has(sortBy) ? sortBy : 'createdAt';
    const direction = order === 'asc' ? 1 : -1;

    results.sort((a, b) => {
      if (safeSortField === 'priority') {
        return (PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]) * direction;
      }
      return String(a[safeSortField]).localeCompare(String(b[safeSortField])) * direction;
    });

    const total = results.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const offset = (safePage - 1) * limit;
    const data = results.slice(offset, offset + limit);

    return {
      data,
      pagination: {
        page: safePage,
        limit,
        total,
        totalPages,
        hasNextPage: safePage < totalPages,
        hasPrevPage: safePage > 1,
      },
    };
  }

  findById(id) {
    return this.tasks.find((task) => task.id === id) || null;
  }

  create({ title, description, status = 'pending', priority = 'medium' }) {
    const timestamp = new Date().toISOString();
    const newTask = {
      id: `task-${crypto.randomUUID().slice(0, 8)}`,
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    this.tasks.push(newTask);
    return newTask;
  }

  update(id, { title, description, status, priority }) {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) return null;

    const existing = this.tasks[index];
    const updated = {
      ...existing,
      title: title !== undefined ? title.trim() : existing.title,
      description: description !== undefined ? description.trim() : existing.description,
      status: status !== undefined ? status : existing.status,
      priority: priority !== undefined ? priority : existing.priority,
      updatedAt: new Date().toISOString(),
    };

    this.tasks[index] = updated;
    return updated;
  }

  delete(id) {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) return null;
    const [removed] = this.tasks.splice(index, 1);
    return removed;
  }
}

export const taskStore = new InMemoryTaskStore();
