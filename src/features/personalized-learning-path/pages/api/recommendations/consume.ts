import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { withAuth } from '@/features/personalized-learning-path/lib/auth-middleware';

const prisma = new PrismaClient();

const consumeSchema = z.object({
  recommendationId: z.string(),
  userId: z.string(),
});

export default withAuth(async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    try {
      const { recommendationId, userId } = consumeSchema.parse(req.body);

      // Ensure the userId from the request body matches the authenticated userId
      if (userId !== (req as any).userId) {
        return res.status(403).json({ message: 'Forbidden: User ID mismatch.' });
      }

      const updatedRecommendation = await prisma.personalizedLearningPath_Recommendation.updateMany({
        where: {
          id: recommendationId,
          userId: userId,
        },
        data: {
          consumed: true,
        },
      });

      if (updatedRecommendation.count === 0) {
        return res.status(404).json({ message: 'Recommendation not found or not authorized.' });
      }

      res.status(200).json({ message: 'Recommendation marked as consumed.' });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: 'Validation Error', errors: error.errors });
      } else {
        console.error('Error consuming recommendation:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      }
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
});


