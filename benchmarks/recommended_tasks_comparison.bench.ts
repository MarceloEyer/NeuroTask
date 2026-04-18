import { Task } from '../src/types';
import { calculatePriority } from '../src/utils/priority';

const generateTasks = (count: number): Task[] => {
  const tasks: Task[] = [];
  for (let i = 0; i < count; i++) {
    tasks.push({
      id: i.toString(),
      title: `Task ${i}`,
      domain: ['Urgente/Agora', 'DJ & Carreira', 'Grana', 'Vida', 'Incubadora'][i % 5] as any,
      impact: Math.floor(Math.random() * 5) + 1,
      urgency: Math.floor(Math.random() * 5) + 1,
      emotionalCost: Math.floor(Math.random() * 5) + 1,
      size: 'Média',
      tags: [],
      status: 'em_andamento',
      createdAt: new Date().toISOString(),
    });
  }
  return tasks;
};

const getRecommendedTasksLogic = (tasks: Task[]) => {
  const activeTasks = tasks.filter(
    (task) => task.status !== 'concluida' && task.status !== 'adiada' && task.status !== 'inbox'
  );

  return activeTasks
    .map((task) => ({
      task,
      priority: calculatePriority(task),
    }))
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 5)
    .map((item) => item.task);
};

// Simulated Memoization
let cachedTasks: Task[] | null = null;
let cachedResult: Task[] | null = null;

const getRecommendedTasksMemoized = (tasks: Task[]) => {
  if (tasks === cachedTasks && cachedResult) {
    return cachedResult;
  }
  cachedTasks = tasks;
  cachedResult = getRecommendedTasksLogic(tasks);
  return cachedResult;
};

const tasks = generateTasks(1000);
const iterations = 1000;

console.log("--- Baseline (No Memoization) ---");
const start1 = performance.now();
for (let i = 0; i < iterations; i++) {
  getRecommendedTasksLogic(tasks);
}
const end1 = performance.now();
const total1 = end1 - start1;
console.log(`Total time: ${total1.toFixed(2)}ms`);
console.log(`Average time: ${(total1 / iterations).toFixed(4)}ms`);

console.log("\n--- Optimized (With Memoization) ---");
const start2 = performance.now();
for (let i = 0; i < iterations; i++) {
  getRecommendedTasksMemoized(tasks);
}
const end2 = performance.now();
const total2 = end2 - start2;
console.log(`Total time: ${total2.toFixed(2)}ms`);
console.log(`Average time: ${(total2 / iterations).toFixed(4)}ms`);

const improvement = ((total1 - total2) / total1) * 100;
console.log(`Improvement: ${improvement.toFixed(2)}%`);
