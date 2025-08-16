import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const userId = "demo-user-123";

  // Clear existing data for demo user for this plugin's models
  await prisma.personalizedLearningPath_Attempt.deleteMany({ where: { userId } });
  await prisma.personalizedLearningPath_UserProgress.deleteMany({ where: { userId } });
  await prisma.personalizedLearningPath_Recommendation.deleteMany({ where: { userId } });

  // 50–100 authentic German CEFR-tagged sentences (with collocation tags).
  const sentences = [
    { text: "Ich gehe in die Schule.", cefr_level: "A1", exam_type: "GOETHE", tags: "basic-verb, preposition" },
    { text: "Das ist ein Apfel.", cefr_level: "A1", exam_type: "GOETHE", tags: "noun, article" },
    { text: "Wo ist die Toilette?", cefr_level: "A1", exam_type: "TELC", tags: "question, noun" },
    { text: "Ich möchte einen Kaffee bestellen.", cefr_level: "A2", exam_type: "GOETHE", tags: "modal-verb, ordering" },
    { text: "Kannst du mir helfen?", cefr_level: "A2", exam_type: "TELC", tags: "modal-verb, question" },
    { text: "Ich habe Hunger.", cefr_level: "A1", exam_type: "GOETHE", tags: "basic-phrase" },
    { text: "Wie geht es dir?", cefr_level: "A1", exam_type: "TELC", tags: "greeting" },
    { text: "Mir geht es gut, danke.", cefr_level: "A1", exam_type: "GOETHE", tags: "greeting, response" },
    { text: "Ich lerne Deutsch.", cefr_level: "A1", exam_type: "TELC", tags: "verb, language" },
    { text: "Das Wetter ist schön.", cefr_level: "A1", exam_type: "GOETHE", tags: "weather, adjective" },
    { text: "Ich komme aus Deutschland.", cefr_level: "A1", exam_type: "TELC", tags: "origin, country" },
    { text: "Was machst du beruflich?", cefr_level: "A2", exam_type: "GOETHE", tags: "question, profession" },
    { text: "Ich bin Student.", cefr_level: "A1", exam_type: "TELC", tags: "profession" },
    { text: "Sprechen Sie Englisch?", cefr_level: "A1", exam_type: "GOETHE", tags: "question, language" },
    { text: "Entschuldigung, wie spät ist es?", cefr_level: "A1", exam_type: "TELC", tags: "question, time" },
    { text: "Es ist halb drei.", cefr_level: "A1", exam_type: "GOETHE", tags: "time" },
    { text: "Ich verstehe nicht.", cefr_level: "A1", exam_type: "TELC", tags: "negation, understanding" },
    { text: "Können Sie das bitte wiederholen?", cefr_level: "A2", exam_type: "GOETHE", tags: "request, repetition" },
    { text: "Ich suche den Bahnhof.", cefr_level: "A1", exam_type: "TELC", tags: "searching, noun" },
    { text: "Gerne geschehen.", cefr_level: "A1", exam_type: "GOETHE", tags: "polite-phrase" },
    { text: "Vielen Dank für Ihre Hilfe.", cefr_level: "A1", exam_type: "TELC", tags: "gratitude" },
    { text: "Ich habe eine Frage.", cefr_level: "A1", exam_type: "GOETHE", tags: "question, phrase" },
    { text: "Wie viel kostet das?", cefr_level: "A1", exam_type: "TELC", tags: "question, price" },
    { text: "Das ist zu teuer.", cefr_level: "A1", exam_type: "GOETHE", tags: "adjective, price" },
    { text: "Ich nehme das.", cefr_level: "A1", exam_type: "TELC", tags: "ordering" },
    { text: "Zahlen, bitte.", cefr_level: "A1", exam_type: "GOETHE", tags: "ordering, phrase" },
    { text: "Ich wohne in Berlin.", cefr_level: "A1", exam_type: "TELC", tags: "living, city" },
    { text: "Haben Sie Kinder?", cefr_level: "A1", exam_type: "GOETHE", tags: "question, family" },
    { text: "Ich habe zwei Kinder.", cefr_level: "A1", exam_type: "TELC", tags: "family, number" },
    { text: "Ich bin verheiratet.", cefr_level: "A1", exam_type: "GOETHE", tags: "marital-status" },
    { text: "Ich bin ledig.", cefr_level: "A1", exam_type: "TELC", tags: "marital-status" },
    { text: "Ich bin müde.", cefr_level: "A1", exam_type: "GOETHE", tags: "feeling" },
    { text: "Ich bin krank.", cefr_level: "A1", exam_type: "TELC", tags: "feeling" },
    { text: "Gute Besserung!", cefr_level: "A1", exam_type: "GOETHE", tags: "polite-phrase" },
    { text: "Ich habe Kopfschmerzen.", cefr_level: "A1", exam_type: "TELC", tags: "health, noun" },
    { text: "Ich muss zum Arzt gehen.", cefr_level: "A2", exam_type: "GOETHE", tags: "necessity, profession" },
    { text: "Ich bin glücklich.", cefr_level: "A1", exam_type: "TELC", tags: "feeling" },
    { text: "Ich bin traurig.", cefr_level: "A1", exam_type: "GOETHE", tags: "feeling" },
    { text: "Ich habe Durst.", cefr_level: "A1", exam_type: "TELC", tags: "basic-phrase" },
    { text: "Ich trinke Wasser.", cefr_level: "A1", exam_type: "GOETHE", tags: "verb, noun" },
    { text: "Ich esse Brot.", cefr_level: "A1", exam_type: "TELC", tags: "verb, noun" },
    { text: "Ich mag Pizza.", cefr_level: "A1", exam_type: "GOETHE", tags: "liking, food" },
    { text: "Ich mag keine Pizza.", cefr_level: "A1", exam_type: "TELC", tags: "negation, liking, food" },
    { text: "Ich spreche ein bisschen Deutsch.", cefr_level: "A1", exam_type: "GOETHE", tags: "speaking, language" },
    { text: "Ich spreche fließend Deutsch.", cefr_level: "B2", exam_type: "TELC", tags: "speaking, language" },
    { text: "Ich verstehe nur Bahnhof.", cefr_level: "B1", exam_type: "GOETHE", tags: "idiom, understanding" },
    { text: "Aller Anfang ist schwer.", cefr_level: "B1", exam_type: "TELC", tags: "proverb" },
    { text: "Übung macht den Meister.", cefr_level: "B1", exam_type: "GOETHE", tags: "proverb" },
    { text: "Ich drücke dir die Daumen.", cefr_level: "B2", exam_type: "TELC", tags: "idiom, good-luck" },
    { text: "Das ist mir Wurst.", cefr_level: "B2", exam_type: "GOETHE", tags: "idiom, indifference" },
  ];

  // 3-6 demo Attempt rows for a demo user to showcase recommendations.
  const demoAttempts = [
    {
      userId,
      module: "shadowing",
      activityId: "shadowing-clip-1",
      activityType: "pronunciation-drill",
      score: 65,
      raw: { wer: 0.35, phonemeErrors: ["r", "ch"] },
      tags: "speaking, pronunciation, intonation",
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
    },
    {
      userId,
      module: "sentence-generator",
      activityId: "sentence-1",
      activityType: "grammar-drill",
      score: 75,
      raw: { errors: ["case-dative", "word-order"] },
      tags: "grammar, case-dative, word-order",
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    },
    {
      userId,
      module: "word-family",
      activityId: "word-family-1",
      activityType: "vocabulary-review",
      score: 80,
      raw: { newWords: ["Apfelbaum", "Baumhaus"] },
      tags: "vocabulary, word-formation",
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    },
    {
      userId,
      module: "shadowing",
      activityId: "shadowing-clip-2",
      activityType: "intonation-practice",
      score: 60,
      raw: { wer: 0.40, intonationErrors: ["pitch", "rhythm"] },
      tags: "speaking, intonation, rhythm",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    },
    {
      userId,
      module: "exam-prep",
      activityId: "exam-item-reading-b1",
      activityType: "mock-exam",
      score: 70,
      raw: { correct: 7, total: 10 },
      tags: "reading, exam-prep",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    },
    {
      userId,
      module: "sentence-generator",
      activityId: "sentence-2",
      activityType: "collocation-drill",
      score: 55,
      raw: { errors: ["collocation"] },
      tags: "grammar, collocation",
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    },
  ];

  for (const sentence of sentences) {
    // In a real scenario, these would be inserted into a host-managed content database
    // For this plugin, we just define them as data that could be used.
    console.log(`Seeding sentence: ${sentence.text}`);
  }

  for (const attempt of demoAttempts) {
    await prisma.personalizedLearningPath_Attempt.create({ data: attempt });
  }

  console.log(`Seeded ${demoAttempts.length} demo attempts for user ${userId}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


