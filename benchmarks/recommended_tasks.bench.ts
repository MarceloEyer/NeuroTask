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

const tasks = generateTasks(1000);

const start = performance.now();
for (let i = 0; i < 1000; i++) {
  getRecommendedTasksLogic(tasks);
}
const end = performance.now();
console.log(`Total time for 1000 iterations with 1000 tasks: ${(end - start).toFixed(2)}ms`);
console.log(`Average time per iteration: ${((end - start) / 1000).toFixed(4)}ms`);
