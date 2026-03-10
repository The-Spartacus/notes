# Notes

A professional, minimalist, and monochrome note-taking application built with **Tauri**, **React**, and **Vite**.

![Notes App](https://raw.githubusercontent.com/The-Spartacus/notes/master/src-tauri/icons/128x128.png)

## ✨ Features

- **Minimalist Aesthetic**: A strictly monochrome design (Black, White, Grey) for a focused, distraction-free writing experience.
- **Detailed Documentation**: Check out the [DOCUMENTATION.md](./DOCUMENTATION.md) for a deep dive into the code and architecture.
- **Always Editable**: Selection of any note immediately opens it in the editor.
- **Explicit Save**: Manual save functionality to ensure your thoughts are committed when you're ready.
- **Clean Workspace**: The editor automatically clears after saving, leaving you with a blank slate for your next idea.
- **Cross-Platform**: Powered by Tauri for a lightweight, high-performance desktop experience.
- **Persistent Storage**: Your notes are saved locally as JSON files.

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or later)
- **Rust** (installed via [rustup](https://rustup.rs/))
- **System Dependencies** (for Linux):
  - `libwebkit2gtk-4.1-dev`
  - `build-essential`
  - `curl`
  - `wget`
  - `file`
  - `libssl-dev`
  - `libgtk-3-dev`
  - `libayatana-appindicator3-dev`
  - `librsvg2-dev`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/The-Spartacus/notes.git
   cd notes
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run in development mode:
   ```bash
   npm run tauri dev
   ```

4. Build the production application:
   ```bash
   npm run tauri build
   ```

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Lucide React (Icons)
- **Backend**: Rust, Tauri
- **Styling**: Vanilla CSS (Custom Monochrome Theme)
- **Packaging**: .deb, .rpm, .AppImage (Linux)

## 📄 License

This project is open-source and available under the MIT License.
