// src/editor/Editor.jsx
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { useEffect } from 'react';

// --- NEW TABLE IMPORTS ---
import { TableNode, TableCellNode, TableRowNode } from '@lexical/table';
import { TablePlugin } from '@lexical/react/LexicalTablePlugin';

import { useEditorStore } from '../store/useEditorStore';
import LocalStoragePlugin from '../plugins/LocalStoragePlugin';
import Toolbar from '../components/Toolbar'; // Import our new Toolbar!
import { MathNode } from '../nodes/MathNode';
import MathPlugin from '../plugins/MathPlugin';

const theme = {
  paragraph: 'editor-paragraph',
  // Add some basic styling so the table has visible borders
  table: 'editor-table',
  tableCell: 'editor-table-cell',
};

function onError(error) {
  console.error(error);
}

const loadInitialState = () => {
  const savedState = localStorage.getItem('quantus_editor_state');
  return savedState ? savedState : null;
};

export default function Editor() {
  const setEditorReady = useEditorStore((state) => state.setEditorReady);

  const initialConfig = {
    namespace: 'QuantusEditor',
    theme,
    onError,
    nodes: [TableNode, TableCellNode, TableRowNode, MathNode], // <-- Added MathNode here
    editorState: loadInitialState(),
  };
  useEffect(() => {
    setEditorReady(true);
  }, [setEditorReady]);

  return (
    <LexicalComposer initialConfig={initialConfig}>
      {/* Render the Toolbar above the text area */}
      <Toolbar /> 
      
      <div style={{ position: 'relative', border: '1px solid #ccc', padding: '10px', borderRadius: '8px', background: '#fff' }}>
        <RichTextPlugin
          contentEditable={<ContentEditable style={{ minHeight: '300px', outline: 'none' }} />}
          placeholder={<div style={{ position: 'absolute', top: '10px', left: '10px', color: '#999', pointerEvents: 'none' }}>Start typing here...</div>}
          ErrorBoundary={LexicalErrorBoundary}
        />
        <HistoryPlugin />
        <LocalStoragePlugin />
        
        {/* The core plugin that listens for the INSERT_TABLE_COMMAND */}
        <TablePlugin />
        <MathPlugin /> 
      </div>
    </LexicalComposer>
  );
}