import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create a demo user
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      name: 'Demo User',
      examType: 'GOETHE',
      examLevel: 'B2',
    },
  });

  console.log(`Created demo user with ID: ${demoUser.id}`);

  // Create multi-exam, multi-level tasks
  const task1 = await prisma.task.upsert({
    where: { id: 'task-goethe-b2-1' },
    update: {},
    create: {
      id: 'task-goethe-b2-1',
      title: 'Goethe B2 Reading Comprehension',
      description: 'Practice reading comprehension for Goethe B2 exam.',
      examType: 'GOETHE',
      examLevel: 'B2',
      category: 'Reading',
    },
  });

  const task2 = await prisma.task.upsert({
    where: { id: 'task-telc-c1-1' },
    update: {},
    create: {
      id: 'task-telc-c1-1',
      title: 'TELC C1 Listening Exercise',
      description: 'Improve listening skills for TELC C1 exam.',
      examType: 'TELC',
      examLevel: 'C1',
      category: 'Listening',
    },
  });

  console.log(`Created tasks: ${task1.title}, ${task2.title}`);

  // Create an example attempt per module (assuming 'module' refers to a task)
  await prisma.attempt.upsert({
    where: { id: 'attempt-1' },
    update: {},
    create: {
      id: 'attempt-1',
      userId: demoUser.id,
      taskId: task1.id,
      featureId: 'example-shadowing', // Assuming this is a feature that generates attempts
      score: 85.5,
      raw: { userResponse: 'Some user input for reading task' },
    },
  });

  await prisma.attempt.upsert({
    where: { id: 'attempt-2' },
    update: {},
    create: {
      id: 'attempt-2',
      userId: demoUser.id,
      taskId: task2.id,
      featureId: 'example-shadowing', // Assuming this is a feature that generates attempts
      score: 78.0,
      raw: { userResponse: 'Some user input for listening task' },
    },
  });

  console.log('Created example attempts.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });




// Integrate Personalized Learning Path plugin seed
import { main as seedPersonalizedLearningPath } from "../features/personalized-learning-path/scripts/seed";

// Modify the main function to call the plugin's seed
const originalMain = main;
main = async () => {
  await originalMain();
  await seedPersonalizedLearningPath();
};


