import { PrismaClient } from "@prisma/client";
import { recomputeForUser } from "./recommender";

// Use the namespaced Prisma Client
const prisma = new PrismaClient();

// This function would be scheduled to run nightly by the host application.
export async function nightlyRecomputeAllUsers() {
  console.log("Starting nightly recomputation for all users...");
  try {
    // Fetch all unique user IDs from the Attempt table
    const users = await prisma.personalizedLearningPath_Attempt.findMany({
      distinct: ["userId"],
      select: { userId: true },
    });

    for (const user of users) {
      console.log(`Recomputing for user: ${user.userId}`);
      await recomputeForUser(user.userId);
    }
    console.log("Nightly recomputation completed.");
  } catch (error) {
    console.error("Error during nightly recomputation:", error);
  }
}

// Example of how the host application might schedule this:
// import cron from 'node-cron';
// cron.schedule('0 2 * * *', () => {
//   nightlyRecomputeAllUsers();
// });

// If using a job queue (e.g., BullMQ):
// import { Queue } from 'bullmq';
// const recomputeQueue = new Queue('recomputeQueue');
// recomputeQueue.add('nightlyRecompute', {}, { repeat: { cron: '0 2 * * *' } });

// In a worker process:
// new Worker('recomputeQueue', async job => {
//   if (job.name === 'nightlyRecompute') {
//     await nightlyRecomputeAllUsers();
//   }
// });


