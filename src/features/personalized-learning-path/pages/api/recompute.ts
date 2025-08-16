import type { NextApiRequest, NextApiResponse } from 'next';
import { recomputeForUser } from '@/features/personalized-learning-path/lib/recommender';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { userId } = req.body;

    if (!userId || typeof userId !== 'string') {
      return res.status(400).json({ message: 'User ID is required' });
    }

    try {
      await recomputeForUser(userId);
      res.status(200).json({ message: `Recomputation triggered for user ${userId}` });
    } catch (error) {
      console.error('Error recomputing for user:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}


