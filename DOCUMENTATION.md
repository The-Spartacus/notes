# Notes App Documentation

This document provides a detailed overview of the Notes application architecture, design system, and development workflow.

## 🏛️ Architecture

The app uses the **Tauri v2** framework, which bridges a **Rust** backend with a **React** frontend.

### Frontend (React + Vite)
- **Framework**: React 19
- **State Management**: React `useState` and `useEffect` hooks in `App.jsx`.
- **Icons**: Lucide React.
- **Styling**: Vanilla CSS for maximum performance and the specific monochrome aesthetic.

### Backend (Rust + Tauri)
- **Language**: Rust
- **Commands**: 
  - `get_notes`: Reads JSON files from the system's App Data directory.
  - `save_note`: Writes note data to a JSON file.
  - `delete_note`: Removes the corresponding JSON file.

## 💾 State Management & Data Flow

1. **Local State**: The `Editor.jsx` component maintains its own local state for the title and content of the note currently being edited. This prevents unnecessary re-renders of the entire app while typing.
2. **Explicit Save**: When the "SAVE" button is clicked, an `invoke` call is made to the Rust backend. Upon success, the global `notes` state in `App.jsx` is updated, and the `activeNoteId` is reset to `null` to clear the editor.
3. **Storage**: Notes are stored as individual `.json` files in the user's application data directory:
   - Linux: `~/.local/share/com.notes.app/notes/`

## 🎨 Monochrome Design System

The application implements a strict monochrome design system to minimize distractions and provide a professional "command-center" feel.

### CSS Variables (`index.css`)
- `--bg-primary`: `#ffffff` (Main workspace)
- `--bg-secondary`: `#f8f8f8` (Sidebar/Headers)
- `--text-primary`: `#000000` (Main content)
- `--text-secondary`: `#666666` (Meta information)
- `--accent-primary`: `#000000` (Buttons/Active states)

### Glassmorphism
Subtle glassmorphism effects are used for the sidebar and editor panes to add depth without introducing color.

## 📂 Project Structure

```text
├── src/                # Frontend React code
│   ├── components/     # UI Components (Sidebar, Editor)
│   ├── App.jsx         # Main application logic and state
│   ├── main.jsx        # React entry point
│   ├── App.css         # Component-specific styles
│   └── index.css       # Global monochrome theme & variables
├── src-tauri/          # Backend Rust code
│   ├── src/
│   │   ├── lib.rs      # Command definitions and core logic
│   │   └── main.rs     # Tauri entry point
│   └── tauri.conf.json # Build and app configuration
└── README.md           # Project overview
```

## 🛠️ Development Workflow

### Adding a New Command
1. Define the command in `src-tauri/src/lib.rs`.
2. Add the command to the `generate_handler!` macro in `run()`.
3. Call the command from the frontend using Tauri's `invoke` API.

### Modifying the Theme
Adjust the CSS variables in `src/index.css`. The entire application is reactive to these values.
