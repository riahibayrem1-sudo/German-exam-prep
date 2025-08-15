import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

describe('Task Filtering Integration Tests', () => {
  beforeAll(async () => {
    // Clean up and seed the database before all tests
    await prisma.attempt.deleteMany({});
    await prisma.mediaAsset.deleteMany({});
    await prisma.download.deleteMany({});
    await prisma.task.deleteMany({});
    await prisma.user.deleteMany({});

    // Seed data for testing
    await prisma.user.create({
      data: {
        id: 'test-user-1',
        email: 'test1@example.com',
        name: 'Test User 1',
        examType: 'GOETHE',
        examLevel: 'B2',
      },
    });

    await prisma.task.createMany({
      data: [
        {
          id: 'task-goethe-b2-reading',
          title: 'Goethe B2 Reading',
          examType: 'GOETHE',
          examLevel: 'B2',
          category: 'Reading',
        },
        {
          id: 'task-goethe-c1-listening',
          title: 'Goethe C1 Listening',
          examType: 'GOETHE',
          examLevel: 'C1',
          category: 'Listening',
        },
        {
          id: 'task-telc-b1-writing',
          title: 'TELC B1 Writing',
          examType: 'TELC',
          examLevel: 'B1',
          category: 'Writing',
        },
        {
          id: 'task-osd-a2-speaking',
          title: 'OSD A2 Speaking',
          examType: 'OSD',
          examLevel: 'A2',
          category: 'Speaking',
        },
        {
          id: 'task-general-a1-vocab',
          title: 'General A1 Vocabulary',
          examType: null,
          examLevel: 'A1',
          category: 'Vocabulary',
        },
      ],
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('should filter tasks by exam type and level', async () => {
    const tasks = await prisma.task.findMany({
      where: {
        examType: 'GOETHE',
        examLevel: 'B2',
      },
    });
    expect(tasks).toHaveLength(1);
    expect(tasks[0].id).toBe('task-goethe-b2-reading');
  });

  it('should filter tasks by exam type only', async () => {
    const tasks = await prisma.task.findMany({
      where: {
        examType: 'GOETHE',
      },
    });
    expect(tasks).toHaveLength(2);
    expect(tasks.some(t => t.id === 'task-goethe-b2-reading')).toBe(true);
    expect(tasks.some(t => t.id === 'task-goethe-c1-listening')).toBe(true);
  });

  it('should filter tasks by level only', async () => {
    const tasks = await prisma.task.findMany({
      where: {
        examLevel: 'A1',
      },
    });
    expect(tasks).toHaveLength(1);
    expect(tasks[0].id).toBe('task-general-a1-vocab');
  });

  it('should return no tasks if no match', async () => {
    const tasks = await prisma.task.findMany({
      where: {
        examType: 'OSD',
        examLevel: 'C1',
      },
    });
    expect(tasks).toHaveLength(0);
  });

  it('should return all tasks if no filters applied', async () => {
    const tasks = await prisma.task.findMany({});
    expect(tasks).toHaveLength(5);
  });
});


