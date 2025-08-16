import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function recomputeForUser(userId: string) {
  // 1. Evaluate last 7 days of attempts.
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const recentAttempts = await prisma.personalizedLearningPath_Attempt.findMany({
    where: {
      userId: userId,
      createdAt: {
        gte: sevenDaysAgo,
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // 2. Compute 7-day rolling averages per skill (reading/listening/writing/speaking).
  // This is a placeholder for more complex skill evaluation.
  const skills = {
    reading: 0,
    listening: 0,
    writing: 0,
    speaking: 0,
  };

  // 3. Rank weakness tags by frequency × severity (severity = 100 - score).
  const weaknessScores: { [key: string]: number } = {};
  recentAttempts.forEach(attempt => {
    const tags = attempt.tags.split(",").map(tag => tag.trim()).filter(tag => tag.length > 0);
    tags.forEach(tag => {
      const severity = 100 - attempt.score;
      weaknessScores[tag] = (weaknessScores[tag] || 0) + severity;
    });
  });

  const sortedWeaknesses = Object.entries(weaknessScores)
    .sort(([, scoreA], [, scoreB]) => scoreB - scoreA)
    .map(([tag]) => tag);

  // 4. Build a Recommendation (3–5 items) using heuristics:
  const recommendations = [];
  let reason = "Based on your recent activities, here are some suggestions:";

  // Placeholder for recommendation logic based on skills and weaknesses
  // This will be expanded in later steps
  if (sortedWeaknesses.length > 0) {
    reason = `Let's focus on your ${sortedWeaknesses[0]} skills.`;
    // Example: if top weakness is 'intonation', recommend shadowing clips
    if (sortedWeaknesses[0] === "intonation") {
      recommendations.push({
        module: "shadowing",
        activityId: "shadowing-clip-1",
        title: "Practice Intonation with Clip 1",
        url: "/shadowing/clip-1",
        estMinutes: 10,
        tags: ["speaking", "intonation"],
      });
    }
  }

  // Ensure at least one recommendation for now
  if (recommendations.length === 0) {
    recommendations.push({
      module: "sentence-generator",
      activityId: "daily-drill",
      title: "Daily Sentence Drill",
      url: "/sentence-generator",
      estMinutes: 15,
      tags: ["grammar", "vocabulary"],
    });
  }

  // Persist daily snapshot in UserProgress and create Recommendation entries.
  await prisma.personalizedLearningPath_UserProgress.upsert({
    where: { userId_day: { userId: userId, day: new Date(new Date().setHours(0, 0, 0, 0)) } },
    update: {
      activityCount: recentAttempts.length,
      avgScore: recentAttempts.reduce((sum, a) => sum + a.score, 0) / recentAttempts.length || 0,
      topWeaknesses: sortedWeaknesses,
      skills: skills,
    },
    create: {
      userId: userId,
      day: new Date(new Date().setHours(0, 0, 0, 0)),
      activityCount: recentAttempts.length,
      avgScore: recentAttempts.reduce((sum, a) => sum + a.score, 0) / recentAttempts.length || 0,
      topWeaknesses: sortedWeaknesses,
      skills: skills,
    },
  });

  await prisma.personalizedLearningPath_Recommendation.create({
    data: {
      userId: userId,
      reason: reason,
      items: recommendations,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // Expires in 24 hours
      consumed: false,
    },
  });
}


