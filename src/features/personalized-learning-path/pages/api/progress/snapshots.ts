import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { withAuth } from '@/features/personalized-learning-path/lib/auth-middleware';

const prisma = new PrismaClient();

export default withAuth(async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const userId = (req as any).userId; // Get userId from authenticated request
    const { days } = req.query;

    const numDays = days ? parseInt(days as string, 10) : 30;
    if (isNaN(numDays) || numDays <= 0) {
      return res.status(400).json({ message: 'Invalid number of days' });
    }

    try {
      const snapshots = await prisma.personalizedLearningPath_UserProgress.findMany({
        where: {
          userId: userId,
          day: {
            gte: new Date(new Date().setDate(new Date().getDate() - numDays)),
          },
        },
        orderBy: {
          day: 'asc',
        },
      });

      res.status(200).json(snapshots);
    } catch (error) {
      console.error('Error fetching progress snapshots:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
});


