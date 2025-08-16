import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { withAuth } from '@/features/personalized-learning-path/lib/auth-middleware';

const prisma = new PrismaClient();

export default withAuth(async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const userId = (req as any).userId; // Get userId from authenticated request

    try {
      const recommendation = await prisma.personalizedLearningPath_Recommendation.findFirst({
        where: {
          userId: userId,
          consumed: false,
        },
        orderBy: {
          createdAt: 'desc',
        },
      });

      if (recommendation) {
        res.status(200).json(recommendation);
      } else {
        res.status(404).json({ message: 'No unconsumed recommendations found for this user.' });
      }
    } catch (error) {
      console.error('Error fetching recommendation:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
});


