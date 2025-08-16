import type { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';
import { withAuth } from '@/features/personalized-learning-path/lib/auth-middleware';
import fs from 'fs/promises';
import path from 'path';

const prisma = new PrismaClient();

export default withAuth(async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { userId: paramUserId } = req.query;
  const authenticatedUserId = (req as any).userId;

  // Ensure the user ID from the URL matches the authenticated user ID
  if (paramUserId !== authenticatedUserId) {
    return res.status(403).json({ message: 'Forbidden: User ID mismatch or unauthorized access.' });
  }

  if (req.method === 'DELETE') {
    try {
      // 1. Delete all related data from the database
      await prisma.personalizedLearningPath_Attempt.deleteMany({ where: { userId: authenticatedUserId } });
      await prisma.personalizedLearningPath_UserProgress.deleteMany({ where: { userId: authenticatedUserId } });
      await prisma.personalizedLearningPath_Recommendation.deleteMany({ where: { userId: authenticatedUserId } });

      // 2. Delete user's downloadable artifacts from the file system
      const userDownloadsPath = path.join(process.cwd(), `public/personalized-learning-path/downloads/${authenticatedUserId}`);
      try {
        await fs.rm(userDownloadsPath, { recursive: true, force: true });
        console.log(`Deleted user artifacts directory: ${userDownloadsPath}`);
      } catch (fileError) {
        console.warn(`Could not delete user artifacts directory ${userDownloadsPath}:`, fileError);
        // Continue even if file deletion fails, as DB records are more critical
      }

      res.status(200).json({ message: `All artifacts for user ${authenticatedUserId} deleted successfully.` });
    } catch (error) {
      console.error('Error deleting user artifacts:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  } else {
    res.setHeader('Allow', ['DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
});


