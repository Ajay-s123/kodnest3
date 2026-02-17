# KodNest Premium Build System - AI Resume Builder

## Project 3: AI Resume Builder — Build Track

A premium gated learning system with 8 sequential steps and proof-of-work validation.

## Setup

```bash
npm install
npm run dev
```

## Routes

- `/rb/01-problem` - Problem Definition
- `/rb/02-market` - Market Analysis
- `/rb/03-architecture` - System Architecture
- `/rb/04-hld` - High-Level Design
- `/rb/05-lld` - Low-Level Design
- `/rb/06-build` - Build Phase
- `/rb/07-test` - Testing Phase
- `/rb/08-ship` - Deployment Phase
- `/rb/proof` - Proof of Work & Final Submission

## Features

### Premium Layout System
- **Top Bar**: Project name, step indicator, status badge
- **Context Header**: Current step name
- **Main Workspace (70%)**: Step content and artifact upload
- **Build Panel (30%)**: Lovable integration panel
- **Proof Footer**: Next step navigation (gated)

### Gating System
- No step skipping allowed
- Next button disabled until artifact uploaded
- Each step stores artifact as `rb_step_X_artifact`
- Step 8 completion unlocks `/rb/proof`

### Proof Page
- 8-step completion status grid
- Input fields for:
  - Lovable link
  - GitHub link
  - Deploy link
- Copy Final Submission button (enabled when all steps complete)

## Tech Stack

- React 18
- React Router 6
- Vite
- LocalStorage for artifact persistence

## Status

✅ Route rail + gating system complete
⏳ Resume builder features (pending next steps)
