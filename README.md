# German Exam Prep Host Application

This is the main host application for the AI-powered German Exam Preparation platform. It is a modular, standards-driven PLUGIN HOST built with Next.js (App Router), Tailwind CSS, and Prisma.

## Local Development Setup

To set up and run the application locally, follow these steps:

1.  **Install Dependencies:**
    ```bash
    pnpm install
    ```

2.  **Run Prisma Migrations:**
    ```bash
    pnpm prisma migrate dev
    ```

3.  **Seed the Database (Optional, for demo data):**
    ```bash
    pnpm tsx src/scripts/seed.ts
    ```

4.  **Start the Development Server:**
    ```bash
    pnpm dev
    ```

    The application will be accessible at `http://localhost:3000` (or the port specified by `process.env.PORT`).

## Project Structure

```
/src
├── /app
│   ├── /(marketing)
│   └── /(dashboard)
├── /api
├── /components
├── /core
│   ├── /sdk
│   ├── /auth
│   ├── /storage
│   ├── /nlp
│   └── /audio
├── /features # plugin slot: plugins live at /src/features/<name>
│   └── /example-shadowing
├── /lib
├── /prisma
│   ├── schema.prisma
│   └── /migrations
└── /scripts
    ├── seed.ts
    ├── dev-tools.ts
    ├── validate-features.ts
    ├── merge-prisma-models.ts
    └── scaffold-feature.ts
/public
/docs
/tests
.github/workflows/ci.yml
.env.example
package.json
README.md
MERGE_INSTRUCTIONS.md
PULL_REQUEST_TEMPLATE.md
```

## Key Features

*   **Plugin Host:** A modular architecture allowing independent feature plugins to be seamlessly integrated.
*   **Feature SDK & Registry:** Manages plugin manifests, routes, and capabilities.
*   **Exam & Level System:** Personalizes content based on user-selected exam type and proficiency level.
*   **Shared Adapters:** Provides common interfaces for NLP, audio, storage, and authentication.
*   **Robust Testing:** Includes unit, integration, contract, and E2E smoke tests.
*   **CI/CD Workflow:** Automated validation and testing for continuous integration.
*   **Security Features:** Rate limiting, input validation, and GDPR compliance.

## Contributing

Refer to `MERGE_INSTRUCTIONS.md` and `PULL_REQUEST_TEMPLATE.md` for guidelines on contributing new features or updates.


