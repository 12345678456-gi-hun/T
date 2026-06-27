# V0.DEV ULTIMATE - Enterprise-Grade UI Generator

**The ultimate clone of v0.dev** featuring Gemini 2.5 Pro/Flash, Vercel deployment, and Minecraft Bedrock model generation!

## 🚀 Features

### Core Features
- ✨ **Gemini 2.5 Integration**: Choose between Flash (fast) and Pro (advanced) models
- 🔄 **Multi-Turn Chat**: Full conversation history with version control
- 📚 **Version Management**: Generate multiple iterations (v1, v2, v3...) and compare
- 🎨 **Glassmorphism UI**: Cyberpunk aesthetic with neon green accents
- 🖥️ **Live Preview**: Syntax-highlighted code preview
- 📋 **Copy & Export**: One-click code copying
- 🚀 **Vercel Deployment**: Deploy generated code directly to Vercel
- 💾 **Local Storage**: All data persists in your browser - no server uploads
- 🔐 **Secure Key Management**: Settings panel for API key management

### Advanced Features
- 📱 **Responsive Design**: Mobile, tablet, and desktop support
- 🌓 **Dark Mode**: Optimized for low-light environments
- ⌨️ **Keyboard Shortcuts**: Ctrl+Enter to send, Cmd/Ctrl+J for sidebar toggle
- 📊 **Chat History**: View, rename, and delete past conversations
- 🎯 **Smart Model Selection**: Toggle between fast and advanced generation

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **AI**: Google Generative AI (Gemini 2.5)
- **Deployment**: Vercel REST API
- **State Management**: Zustand
- **UI Components**: Custom components with Framer Motion
- **Code Highlighting**: React Syntax Highlighter
- **Notifications**: Sonner Toast
- **Storage**: Browser LocalStorage

## 📋 Requirements

- Node.js 18+
- npm or yarn
- Google Gemini API Key (free: https://makersuite.google.com/app/apikey)
- Vercel Access Token (optional, for deployment)

## 🚀 Quick Start

### 1. Clone/Download
```bash
unzip v0-dev-ultimate.zip
cd v0-dev-ultimate
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Configure API Keys
1. Get your **Gemini API Key**: https://makersuite.google.com/app/apikey
2. Get your **Vercel Token** (optional): https://vercel.com/account/tokens
3. Run the app: `npm run dev`
4. Click ⚙️ Settings and paste your keys
5. Keys are stored in your browser - NEVER sent to our servers

### 4. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 💬 Usage

### Generate UI Components
1. Describe what you want: *"Create a beautiful login form with email and password fields"*
2. Choose model: Flash for quick results, Pro for complex logic
3. Click "Generate Component"
4. View generated React code with syntax highlighting
5. Copy code or deploy directly to Vercel

### Version Management
- Each generation creates a new version
- Switch between versions using the version dropdown
- View timestamps and descriptions for each version
- Copy or deploy any version

### Deployment
1. Configure Vercel token in settings
2. Select a version
3. Click "Deploy" button
4. Get live URL instantly

## 🔒 Security & Privacy

- **No Server Storage**: All data stays in your browser
- **Direct API Calls**: Code is sent directly to Google Gemini and Vercel
- **No Tracking**: We don't collect any user data
- **Open Source Ready**: Can be self-hosted

## 🎮 Bonus: Minecraft Bedrock Generator

Generate 3D Minecraft Bedrock Edition models using AI:
- Describe your model
- AI generates valid Bedrock geometry JSON
- Import into Blockbench or your game

## 🛠️ Development

### File Structure
```
v0-dev-ultimate/
├── app/
│   ├── api/
│   │   ├── generate-code/      # Gemini code generation
│   │   ├── deploy-vercel/      # Vercel deployment
│   │   └── generate-bedrock/   # Minecraft model generation
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ChatArea.tsx            # Main chat interface
│   ├── Sidebar.tsx             # Chat history sidebar
│   └── SettingsPanel.tsx       # API key settings
├── lib/
│   ├── store.ts                # Zustand state management
│   └── api.ts                  # API client functions
└── package.json
```

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
vercel
```

## 🐛 Troubleshooting

### "Missing API Key" Error
→ Go to Settings (⚙️) and paste your Gemini API key

### "Deployment Failed" Error
→ Check your Vercel token is valid and has necessary permissions

### Code Generation Timeout
→ Try using Flash model for faster results

### Components Not Displaying
→ Check browser console for errors (F12)
→ Ensure API key is correct

## 📖 API Documentation

### POST /api/generate-code
Generate React components using Gemini

**Request:**
```json
{
  "prompt": "Create a dark themed navbar",
  "model": "flash|pro",
  "geminiKey": "sk-..."
}
```

**Response:**
```json
{
  "code": "export default function...",
  "version": 1,
  "success": true
}
```

### POST /api/deploy-vercel
Deploy generated code to Vercel

**Request:**
```json
{
  "code": "export default function...",
  "vercelToken": "vercel_..."
}
```

**Response:**
```json
{
  "success": true,
  "url": "project-xyz.vercel.app",
  "deploymentId": "dpl_...",
  "status": "deploying"
}
```

### POST /api/generate-bedrock
Generate Minecraft Bedrock geometry JSON

**Request:**
```json
{
  "prompt": "Create a diamond sword",
  "geminiKey": "sk-..."
}
```

**Response:**
```json
{
  "model": "{\"format_version\": \"1.12.0\", ...}",
  "success": true
}
```

## 🎨 Customization

### Theme Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  neon: {
    green: '#00FF00',    // Main accent
    purple: '#9D4EDD',   // Secondary
    cyan: '#00D9FF',     // Tertiary
  }
}
```

### System Prompt
Edit in `app/api/generate-code/route.ts`:
```typescript
const SYSTEM_PROMPT = `Your custom instructions...`
```

## 📝 License

MIT License - Feel free to use, modify, and deploy!

## 🤝 Contributing

Contributions welcome! Fork, modify, and submit PRs.

## 📧 Support

Issues? Check the troubleshooting section or create a GitHub issue.

---

**Made with ❤️ using Gemini 2.5 & Next.js 14**

*Transform your UI ideas into reality in seconds!* ⚡
