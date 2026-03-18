# AG-UI Client React

A modern React chat client for the AG-UI (Agent UI) system, supporting real-time streaming AI responses and dynamic component rendering.

## 🚀 Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite 8** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first styling
- **PostCSS** - CSS processing

## ✨ Features

- **Real-time streaming** - AI responses streamed via Server-Sent Events (SSE)
- **Dynamic component rendering** - Agent can render custom UI components (e.g., carousels, cards)
- **Facebook-style chat bubbles** - Modern chat UI with role-based alignment
- **Component registry** - Extensible system for registering new message component types
- **TypeScript** - Fully typed models and components

## 📁 Project Structure

```
src/
├── components/
│   ├── chat.tsx          # Main chat interface (input, message list, send button)
│   └── message.tsx       # Dynamic message renderer with component registry
├── hooks/
│   └── ag-ui-client.ts   # Custom hook for AG-UI server communication
├── models/
│   ├── message-entity.ts # Message and response type definitions
│   └── options.ts        # Option value interface for carousel components
├── App.tsx               # Root application component
├── main.tsx              # Application entry point
└── index.css             # Global styles and Tailwind CSS directives
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_API_URL=http://localhost:5170
```

### Running the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## 🧩 Message Types

The system supports the following message types, rendered dynamically via the component registry:

| Type | Description |
|------|-------------|
| `TEXT_MESSAGE` | Standard text chat bubble |
| `CAROUSEL_MESSAGE` | Horizontal list of selectable option cards |

### Adding a New Message Type

1. Add the new type to `MessageType` in `src/models/message-entity.ts`:

```typescript
export type MessageType = "TEXT_MESSAGE" | "CAROUSEL_MESSAGE" | "YOUR_NEW_TYPE";
```

2. Create a new component in `src/components/message.tsx`
3. Register it in the `componentRegistry`:

```typescript
const componentRegistry = {
  "TEXT_MESSAGE": Message,
  "CAROUSEL_MESSAGE": Carrousel,
  "YOUR_NEW_TYPE": YourNewComponent
};
```

## 📡 Backend Integration

The client connects to the AG-UI backend via HTTP POST with Server-Sent Events (SSE) streaming.

### Request Format

```json
{
  "messages": [
    { "id": "uuid", "content": "Hello!", "role": "user" }
  ]
}
```

### Response Format

**Text message:**
```json
{ "type": "TEXT_MESSAGE_CONTENT", "delta": "Hello, how can I help?" }
```

**Component render:**
```json
{
  "type": "CAROUSEL_MESSAGE",
  "componentData": [
    { "name": "Option 1", "description": "First choice" },
    { "name": "Option 2", "description": "Second choice" }
  ]
}
```
