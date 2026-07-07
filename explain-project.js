#!/usr/bin/env node

/**
 * GitHub Automation Bot - Project Explanation Script
 * Provides an interactive guide through the project structure and architecture
 */

const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  blue: '\x1b[34m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
};

function header(text) {
  console.log(`\n${colors.bright}${colors.blue}${'='.repeat(70)}${colors.reset}`);
  console.log(`${colors.bright}${colors.blue}  ${text}${colors.reset}`);
  console.log(`${colors.bright}${colors.blue}${'='.repeat(70)}${colors.reset}\n`);
}

function section(text) {
  console.log(`${colors.bright}${colors.cyan}▸ ${text}${colors.reset}`);
}

function subsection(text) {
  console.log(`${colors.green}  ▪ ${text}${colors.reset}`);
}

function code(text) {
  console.log(`${colors.dim}  ${text}${colors.reset}`);
}

function bullet(text) {
  console.log(`${colors.yellow}  • ${text}${colors.reset}`);
}

// Main explanation
header('GitHub Automation Bot - Project Guide');

console.log(`${colors.bright}What is this?${colors.reset}`);
console.log(
  `An event-driven GitHub automation bot that lets users sign in, connect their`
);
console.log(
  `repositories, and automatically manage GitHub events with AI-powered insights.`
);

// Tech Stack
header('Tech Stack');
section('Frontend');
subsection('Next.js 15 (App Router, React Server Components)');
subsection('React 19 + TypeScript (strict mode)');
subsection('Tailwind CSS v3 + shadcn/ui (new-york theme)');

section('Backend');
subsection('Next.js API Routes (serverless)');
subsection('Node.js runtime');
subsection('Vitest for unit testing');

section('Database');
subsection('Prisma 6 ORM');
subsection('PostgreSQL (Neon in production)');

section('External Services');
subsection('GitHub API via Octokit');
subsection('Google Generative AI (Gemini)');
subsection('Slack Incoming Webhooks');
subsection('Auth.js v5 (NextAuth) with GitHub OAuth');

section('Package Manager');
subsection('pnpm');

// Architecture
header('Architecture Overview');

section('src/lib/ - Core Business Logic');
code('├─ auth.ts          NextAuth config + GitHub token encryption');
code('├─ webhook.ts       HMAC-SHA256 signature verification');
code('├─ rule-engine.ts   Rule matching + template rendering (pure functions)');
code('├─ github.ts        Octokit wrappers (labels, comments, etc)');
code('├─ slack.ts         Slack Block Kit builder');
code('├─ gemini.ts        AI analysis via Google GenAI');
code('├─ crypto.ts        AES-256-GCM encryption/decryption');
code('└─ services/');
code('   ├─ event-processor.ts  Orchestrates event flow end-to-end');
code('   └─ retry.ts            Re-attempts failed operations (cron job)');

section('src/app/api/ - API Routes');
code('├─ auth/            NextAuth endpoint');
code('├─ webhooks/github  GitHub webhook receiver');
code('├─ repositories/    Manage connected repos');
code('├─ rules/           CRUD for automation rules');
code('├─ events/          Event history + filtering');
code('├─ logs/            Request/response logs');
code('├─ settings/        User configuration');
code('└─ cron/retry       Background job for retries');

section('src/app/(dashboard)/ - Authenticated Pages');
code('├─ dashboard/       Overview + statistics');
code('├─ repositories/    View & manage connections');
code('├─ rules/           Create & edit automation rules');
code('├─ events/          View event history & details');
code('├─ logs/            Request logs');
code('└─ settings/        User preferences');

section('src/components/ - UI Components');
code('├─ ui/              shadcn/ui primitives');
code('└─ dashboard/       Feature-specific dashboard components');

section('prisma/schema.prisma - Data Models');
bullet('Repository - connected GitHub repos');
bullet('Rule - automation rules per repository');
bullet('Event - incoming GitHub webhooks');
bullet('GithubLog - GitHub API call history');
bullet('SlackLog - Slack message history');
bullet('EncryptedToken - encrypted GitHub OAuth token');
bullet('Account, Session, VerificationToken - NextAuth models');

// Key Flows
header('Key Workflows');

section('1️⃣  User Authentication');
bullet('User signs in via GitHub OAuth');
bullet('GitHub token is encrypted with AES-256-GCM');
bullet('Token stored securely in database');
bullet('Sessions managed by NextAuth');

section('2️⃣  Webhook Event Processing');
bullet('GitHub sends webhook to /api/webhooks/github');
bullet('Signature verified with HMAC-SHA256');
bullet('Deduped by deliveryId (unique constraint)');
bullet('Payload normalized to internal format');
bullet('Event stored in database');
bullet('Rules engine evaluates matching conditions');
bullet('Actions executed: add labels, post comments, notify Slack');
bullet('Failures persisted with retry count');

section('3️⃣  Rule Engine');
bullet('Rules are data (stored in DB), not code');
bullet('Pure functions: matchesRule() & renderTemplate()');
bullet('Supports pattern matching & Handlebars templating');
bullet('Test suite in __tests__/rule-engine.test.ts');

section('4️⃣  Background Retry Job');
bullet('Cron endpoint at /api/cron/retry');
bullet('Picks up failed github/slack rows');
bullet('Re-attempts with exponential backoff');
bullet('Keeps trying until success or max retries');

section('5️⃣  AI Enrichment');
bullet('Webhook payload sent to Gemini API');
bullet('Generates JSON analysis (category, sentiment, etc)');
bullet('Result stored & available in dashboard');

// Golden Rules
header('Golden Rules');

bullet('Never expose secrets to the client (encrypted server-side only)');
bullet('Always verify webhook signatures before processing');
bullet('Dedupe webhook events by deliveryId');
bullet('Nothing silently fails - all operations logged with status');
bullet('Rules are data (database), not hardcoded logic');
bullet('Keep src/lib/* pure for testability');
bullet('Enums/schemas in constants.ts & validations.ts stay in sync');

// Commands
header('Available Commands');

code('pnpm dev                  # Run dev server (http://localhost:3000)');
code('pnpm build               # Build for production');
code('pnpm test                # Run Vitest suite');
code('pnpm typecheck           # TypeScript check');
code('pnpm lint                # ESLint check');
code('pnpm prisma:migrate      # Create/apply database migration');
code('pnpm db:seed             # Load demo data');

// Environment Setup
header('Environment Setup');

bullet('Copy .env.example to .env.local');
bullet('Required: GITHUB_ID, GITHUB_SECRET (OAuth app)');
bullet('Required: DATABASE_URL (PostgreSQL connection)');
bullet('Required: ENCRYPTION_KEY (32-char hex for AES-256)');
bullet('Optional: SLACK_WEBHOOK_URL, GOOGLE_GENERATIVE_AI_API_KEY');
bullet('Optional: NEXTAUTH_SECRET (auto-generated if missing locally)');

// Key Files to Know
header('Key Files to Know');

section('Configuration');
code('next.config.ts          Next.js build config');
code('vitest.config.ts        Test runner config');
code('tailwind.config.ts      Tailwind CSS config');
code('tsconfig.json           TypeScript strict settings');
code('prisma/schema.prisma    Database schema + migrations');

section('Constants & Validation');
code('src/lib/constants.ts    Event types, rule operators, etc');
code('src/lib/validations.ts  Zod schemas for inputs');

section('Tests (Unit-tested pure logic)');
code('__tests__/rule-engine.test.ts    Rule matching & templates');
code('__tests__/webhook.test.ts        Signature verification');
code('__tests__/crypto.test.ts         Encryption/decryption');

// Deployment
header('Deployment');

bullet('Built for Vercel (serverless)');
bullet('Database: Neon (PostgreSQL as a service)');
bullet('Environment variables configured in Vercel dashboard');
bullet('Cron jobs via Vercel Crons API');
bullet('See vercel.json for cron schedule');

// Project Goals
header('Project Goals');

bullet('Automate GitHub workflows without code commits');
bullet('AI-powered event analysis & enrichment');
bullet('Multi-rule engine with database persistence');
bullet('Slack notifications for team visibility');
bullet('Full audit trail of all operations');
bullet('Type-safe end-to-end (TypeScript + Zod)');
bullet('Testable pure logic + integration tests');

// Getting Started
header('Getting Started');

console.log(`${colors.bright}1. Install dependencies${colors.reset}`);
code('pnpm install');

console.log(`\n${colors.bright}2. Configure environment${colors.reset}`);
code('cp .env.example .env.local');
code('# Edit .env.local with your GitHub OAuth credentials');

console.log(`\n${colors.bright}3. Set up database${colors.reset}`);
code('pnpm prisma:migrate dev');
code('pnpm db:seed');

console.log(`\n${colors.bright}4. Run development server${colors.reset}`);
code('pnpm dev');
code('# Open http://localhost:3000');

console.log(`\n${colors.bright}5. Sign in & connect a repository${colors.reset}`);
code('# Use GitHub OAuth to sign in');
code('# Go to /repositories to add a repo');
code('# Create a webhook in GitHub pointing to your /api/webhooks/github');

console.log(`\n${colors.bright}6. Create automation rules${colors.reset}`);
code('# Go to /rules to set up event automation');
code('# Test by triggering GitHub events');

console.log(`\n`);
header('Happy Coding! 🚀');

console.log(`For more details, see:\n`);
code('  • README.md - Project overview');
code('  • CLAUDE.md - Architecture & gotchas');
code('  • prisma/schema.prisma - Database models');
code('  • src/lib/constants.ts - Enums & options\n\n');
