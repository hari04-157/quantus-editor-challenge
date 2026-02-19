// src/plugins/LocalStoragePlugin.jsx
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useEffect } from 'react';

const STORAGE_KEY = 'quantus_editor_state';

export default function LocalStoragePlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    // registerUpdateListener fires safely every time the Lexical state changes
    return editor.registerUpdateListener(({ editorState }) => {
      // Serialize the state to JSON and save it to the browser
      const jsonString = JSON.stringify(editorState.toJSON());
      localStorage.setItem(STORAGE_KEY, jsonString);
    });
  }, [editor]);

  return null; // Plugins don't render any visual UI!
}