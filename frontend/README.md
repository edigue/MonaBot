# MonaBot - AutoPilot

AI-powered DeFi execution on Monad via Farcaster Frames.

## Features

- **DCA (Dollar Cost Averaging)**: Set up automated recurring purchases
- **Stats Dashboard**: View your portfolio and transaction history
- **AI Settings**: Configure AI-driven trading strategies (aggressive/conservative)
- **Delegation**: Create and manage wallet permissions

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Farcaster Frames API

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:

```bash
NEXT_PUBLIC_URL=your-deployment-url
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) to see the frame preview.

## API Routes

- `/api/frame` - POST endpoint for handling frame interactions
- `/api/og` - GET endpoint for dynamic Open Graph images

## Testing on Farcaster

1. Deploy to Vercel or your preferred hosting platform
2. Share your deployment URL on Warpcast
3. The frame will render with interactive buttons

## Development

The main frame logic is in:
- `app/page.tsx` - Frame metadata and preview page
- `app/api/frame/route.ts` - Frame interaction handler
- `app/api/og/route.ts` - Open Graph image generator

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/monabot)

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new).

Make sure to set the `NEXT_PUBLIC_URL` environment variable to your deployment URL.
