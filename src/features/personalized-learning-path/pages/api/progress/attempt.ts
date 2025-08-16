import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { withAuth } from '@/features/personalized-learning-path/lib/auth-middleware';

// Use the namespaced Prisma Client
const prisma = new PrismaClient();

const attemptSchema = z.object({
  userId: z.string(),
  module: z.string(),
  activityId: z.string(),
  activityType: z.string(),
  score: z.number().min(0).max(100),
  tags: z.string(), // Stored as a comma-separated string
  raw: z.record(z.any()),
});

export default withAuth(async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    try {
      const parsedAttempt = attemptSchema.parse(req.body);

      // Enforce user-level access: userId from body must match authenticated userId
      if (parsedAttempt.userId !== (req as any).userId) {
        return res.status(403).json({ message: 'Forbidden: User ID mismatch.' });
      }

      const newAttempt = await prisma.personalizedLearningPath_Attempt.create({
        data: {
          userId: parsedAttempt.userId,
          module: parsedAttempt.module,
          activityId: parsedAttempt.activityId,
          activityType: parsedAttempt.activityType,
          score: parsedAttempt.score,
          tags: parsedAttempt.tags,
          raw: parsedAttempt.raw,
        },
      });

      res.status(201).json(newAttempt);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: 'Validation Error', errors: error.errors });
      } else {
        console.error('Error ingesting attempt:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      }
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
});


