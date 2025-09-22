# No_Machine

Your AI boundary coach. Transform uncomfortable rejections into polite, empowering responses that protect your time and energy.

## Features

- **The Soft No**: Gentle and polite refusals that maintain relationships
- **The Clear No**: Direct, respectful responses with no ambiguity
- **The Wall**: Firm, non-negotiable boundaries for absolute clarity
- **AI-Generated Images**: Visual aids to accompany your boundary messages
- **User Authentication**: Secure login with Supabase
- **Responsive Design**: Works on all devices

## Tech Stack

- **Framework**: Next.js 14 with App Router + TypeScript
- **Authentication**: Supabase Auth with SSR support
- **Styling**: Tailwind CSS + shadcn/ui
- **AI APIs**:
  - Anthropic Claude Opus 4.1 for response generation
  - FAL.ai Flux Realism for image generation
- **Deployment**: Vercel

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd no-machine
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Copy `.env.local.example` to `.env.local` and fill in your API keys:
   ```bash
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

   # AI APIs
   ANTHROPIC_API_KEY=your-anthropic-api-key
   FAL_API_KEY=your-fal-api-key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000) in your browser**

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checker
```

## API Setup

### Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings → API to get your URL and anon key
3. Enable Google OAuth in Authentication → Providers (optional)

### Anthropic API

1. Get your API key from [console.anthropic.com](https://console.anthropic.com)
2. Make sure you have access to Claude Opus 4.1

### FAL.ai API

1. Sign up at [fal.ai](https://fal.ai)
2. Get your API key from the dashboard
3. Ensure access to the Flux Realism model

## Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `ANTHROPIC_API_KEY`
   - `FAL_API_KEY`
4. Deploy!

### Environment Variables for Production

Make sure to update your Supabase authentication URLs:
- Add your Vercel domain to Supabase → Authentication → URL Configuration
- Set redirect URLs to include your production domain

## How It Works

1. **User Input**: Describe the situation you want to decline
2. **AI Processing**: Claude generates 3 different boundary responses
3. **Image Generation**: FAL.ai creates accompanying visuals
4. **Response Display**: Choose and copy your preferred response
5. **Send with Confidence**: Use the response to set healthy boundaries

## The No_Machine Persona

The app uses a specific AI persona:

> "You are the 'No Machine,' a boundary coach AI. Your persona is a reformed people-pleaser who is now an expert at helping others set clear, healthy boundaries without the guilt. Your tone is empathetic, empowering, and a little bit humorous."

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `npm run type-check && npm run lint`
5. Submit a pull request

## License

MIT License - feel free to use this project for your own boundary-setting needs!

---

*Transform rejections into empowering boundary-setting with No_Machine* 💪
