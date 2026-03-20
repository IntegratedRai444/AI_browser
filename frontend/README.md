# Comet AI Interface - BrowserPilot Frontend

A modern, Perplexity-style AI search interface built with React, TypeScript, and Tailwind CSS.

## 🎨 Design Features

- **Dark Theme**: Deep black background with glassmorphism effects
- **Minimal UI**: Clean, floating search box with subtle animations
- **Neon Accents**: Blue/purple glow effects on focus and interaction
- **Chat Mode**: Seamless transition from search to conversation
- **Responsive Design**: Works beautifully on desktop and mobile

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Sidebar.tsx      # Left navigation sidebar
│   ├── TopBar.tsx       # Top header bar
│   ├── SearchBox.tsx    # Main search interface
│   ├── ChatLayout.tsx   # Chat conversation layout
│   ├── MessageBubble.tsx # Individual message component
│   ├── ChatInput.tsx    # Chat input with controls
│   ├── SourcesList.tsx  # Source citations display
│   └── ActionSteps.tsx  # Action steps display
├── hooks/
│   └── useChat.ts       # Chat state management
├── services/
│   └── api.ts           # API service layer
├── App.tsx              # Main application component
└── index.css            # Global styles and animations
```

## 🎯 Key Components

### SearchBox
- Centered floating input with glassmorphism
- Model selector (NVIDIA models)
- Tool selector (Computer vision)
- Voice recording button
- Suggested queries

### ChatLayout
- Message bubbles with timestamps
- Source citations with links
- Collapsible action steps
- Auto-scroll to latest message
- Loading indicators with typing animation

### Sidebar
- Minimal icon-based navigation
- Home, History, Tasks, Settings
- New chat button
- Hover tooltips

## 🔌 API Integration

The frontend connects to the BrowserPilot backend:

```typescript
// Example API call
const response = await apiService.ask({
  query: "Search for best coffee shops",
  model: "nvidia-nemotron",
  tools: ["Computer"],
  format: "txt"
});
```

## 🎨 Design System

### Colors
- **Background**: `#0a0a0a` (deep black)
- **Text**: White with gray variations
- **Accent**: Blue (`#3b82f6`) and Purple (`#8b5cf6`)
- **Glass**: `rgba(255,255,255,0.05)` background

### Typography
- **Font**: Inter (Google Fonts)
- **Sizes**: Large, readable text with good hierarchy
- **Weights**: 300-700 for visual variety

### Animations
- **Float**: Gentle floating effect
- **Glow**: Neon glow on focus
- **Slide-up**: Smooth entry animations
- **Typing**: Loading indicator dots

## 📱 Responsive Features

- **Mobile**: Search box adapts to screen size
- **Tablet**: Optimized spacing and layout
- **Desktop**: Full experience with all features

## ⚡ Performance

- **Optimized**: Lazy loading and code splitting
- **Smooth**: 60fps animations with CSS transforms
- **Efficient**: Minimal re-renders with React hooks

---

**Built with ❤️ for BrowserPilot's NVIDIA-powered AI assistant**
