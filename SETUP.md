# V0.DEV ULTIMATE - Setup Guide

## Step-by-Step Installation

### Prerequisites
- **Node.js 18+**: Download from https://nodejs.org/
- **npm** or **yarn**: Comes with Node.js
- **Git** (optional): For version control

### 1. Extract the Project
```bash
unzip v0-dev-ultimate.zip
cd v0-dev-ultimate
```

### 2. Install Dependencies
```bash
npm install
```

This will download and install:
- Next.js 14
- React 18
- Tailwind CSS
- Google Generative AI SDK
- And more...

### 3. Get Your API Keys

#### Gemini API Key (Required)
1. Visit: https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy your key (looks like: `AIza...`)
4. Keep it safe!

#### Vercel Token (Optional, for deployment)
1. Visit: https://vercel.com/account/tokens
2. Click "Create Token"
3. Name it: "v0-dev-deployment"
4. Copy your token

### 4. Run Locally
```bash
npm run dev
```

Open: http://localhost:3000

You'll see a loading screen, then the main interface.

### 5. Configure Keys
1. Click ⚙️ **Settings** button
2. Paste your **Gemini API Key** and click "Update"
3. (Optional) Paste your **Vercel Token** and click "Update"
4. Keys are saved to your browser's local storage

### 6. Start Generating!

Type a prompt like:
```
Create a beautiful dark themed dashboard with stats cards, 
chart, and user profile section. Use Tailwind CSS with 
neon green accent colors.
```

Click "✨ Generate Component" and watch the magic happen! ✨

## Configuration Files

### .env.example
```env
# These are OPTIONAL - you can input via Settings UI instead
NEXT_PUBLIC_GEMINI_API_KEY=
VERCEL_ACCESS_TOKEN=
```

If you prefer environment variables:
1. Copy `.env.example` to `.env.local`
2. Add your keys
3. Restart dev server

## Build for Production

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

Follow the prompts to connect your GitHub and deploy!

## Troubleshooting

### "npm: command not found"
→ Install Node.js from https://nodejs.org/

### "Cannot find module"
→ Run `npm install` again

### "API Key is invalid"
→ Check your key at https://makersuite.google.com/app/apikey
→ Make sure you copied the entire key

### "Deployment failed"
→ Verify your Vercel token is correct
→ Check your Vercel account has deployment quota

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Clear Browser Storage
If you have issues, clear your browser's local storage:
1. Open DevTools (F12)
2. Application → Local Storage
3. Find entry with "v0-dev-store"
4. Delete it
5. Refresh page

## System Requirements

- **CPU**: Any modern processor
- **RAM**: 2GB minimum, 4GB+ recommended
- **Disk**: 500MB for node_modules
- **Internet**: Required for API calls

## File Structure

```
v0-dev-ultimate/
├── app/
│   ├── api/                    # API Routes
│   │   ├── generate-code/
│   │   ├── deploy-vercel/
│   │   └── generate-bedrock/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
│
├── components/
│   ├── ChatArea.tsx            # Main chat interface
│   ├── Sidebar.tsx             # Chat history
│   └── SettingsPanel.tsx       # Settings modal
│
├── lib/
│   ├── store.ts                # State management (Zustand)
│   └── api.ts                  # API client
│
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── tailwind.config.ts          # Tailwind config
├── next.config.js              # Next.js config
└── postcss.config.js           # PostCSS config
```

## Environment Variables

### Optional (via .env.local)
```env
# Gemini API Key
NEXT_PUBLIC_GEMINI_API_KEY=your_key_here

# Vercel Deployment Token
VERCEL_ACCESS_TOKEN=your_token_here
```

### Note
- `NEXT_PUBLIC_*` variables are exposed to the browser
- Keep your tokens safe!
- Never commit `.env.local` to git

## First-Time Tips

1. **Start Simple**: Try "Create a button" to understand the output
2. **Use Flash Model**: Faster for quick tests
3. **Use Pro Model**: For complex layouts and logic
4. **Version History**: Compare different outputs
5. **Check Browser Console**: If something breaks (F12)
6. **Read Code**: Learn from what AI generates

## Next Steps

- ✅ Generate your first component
- 📚 Explore version history
- 🚀 Deploy to Vercel
- 🎨 Customize colors and themes
- 🤝 Share your creations!

## Common Prompts

### Navbar
```
Create a responsive navigation bar with logo, menu items, 
and user profile dropdown. Use dark theme with neon accent.
```

### Dashboard
```
Build a admin dashboard with sidebar, top navigation, 
statistics cards, and a chart. Include real-time data updates.
```

### Form
```
Create a sign-up form with email, password, confirm password 
fields. Add form validation and error messages.
```

### Card Component
```
Design a product card with image, title, price, rating, 
and add to cart button. Make it interactive.
```

## Getting Help

- 📖 Check README.md for documentation
- 🐛 Look at browser console (F12) for errors
- 💬 Refine your prompts for better results
- 🔍 Check API key configuration

---

**You're all set! Happy coding!** 🚀
