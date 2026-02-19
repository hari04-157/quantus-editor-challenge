# Quantus Software Hiring Challenge: Rich Text Editor

A React-based rich text editor built using the Lexical framework, fulfilling the requirements for the Quantus Software full-stack hiring challenge.

## 🏗️ Architectural Decisions

This project was intentionally structured to prioritize modularity, separation of concerns, and future extensibility. 

### 1. Folder Structure
The `src` directory is strictly divided by responsibility:
* `/components`: Houses dumb/presentational UI elements (e.g., `Toolbar.jsx`).
* `/editor`: Contains the core `LexicalComposer` and configuration.
* `/nodes`: Stores custom Lexical node definitions and their React visual wrappers (e.g., `MathNode.js`, `EquationComponent.jsx`).
* `/plugins`: Bridges the UI and the Editor State (e.g., `MathPlugin.jsx`, `LocalStoragePlugin.jsx`).
* `/store`: Holds the Zustand state management.

### 2. State Management (Zustand vs. Lexical)
To avoid unnecessary React re-renders, state was deliberately decoupled:
* **Editor State:** Managed entirely by Lexical's highly optimized internal state tree. 
* **UI State:** Managed by **Zustand** (`useEditorStore`). Variables like loading states or modal toggles are kept out of the main editor component to ensure blazingly fast typing performance.

### 3. Modularity & Extensibility
* **Tables:** Table insertion logic is intentionally decoupled from the UI. The Toolbar simply dispatches an `INSERT_TABLE_COMMAND`, which the `TablePlugin` listens for. This ensures the UI remains completely agnostic of the complex DOM manipulation required to render tables.
* **Mathematical Expressions:** KaTeX was integrated via a custom `DecoratorNode` (`MathNode`). This node stores the raw LaTeX string, while `EquationComponent` handles the visual rendering and edit-mode toggling safely. 

### 4. Persistence
A custom `LocalStoragePlugin` leverages Lexical's `registerUpdateListener` to serialize the `editorState` to JSON on every keystroke. The editor hydrates this data during its initial configuration, ensuring seamless session restoration without blocking the main render thread.

## 🚀 How to Run Locally

1. Clone the repository.
2. Install dependencies:
   \`npm install\`
3. Start the Vite development server:
   \`npm run dev\`
4. Open \`http://localhost:5173/\` in your browser.

## 🛠️ Tech Stack
* **React 18** (Vite)
* **Lexical** (`@lexical/react`, `@lexical/table`)
* **Zustand** (UI State Management)
* **KaTeX** (Math Rendering)