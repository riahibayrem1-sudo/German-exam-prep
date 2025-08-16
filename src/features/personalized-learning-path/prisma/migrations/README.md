This directory will contain Prisma migration files for the Personalized Learning Path plugin.

To generate new migrations, you would typically run:

```bash
npx prisma migrate dev --name <migration_name> --schema src/features/personalized-learning-path/prisma/schema.prisma.block
```

Note: The host application will manage the actual Prisma migrations. This directory serves as a placeholder for the plugin's specific model changes.


