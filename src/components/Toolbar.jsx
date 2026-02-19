// src/components/Toolbar.jsx
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { INSERT_TABLE_COMMAND } from '@lexical/table';
import { INSERT_MATH_COMMAND } from '../plugins/MathPlugin';

export default function Toolbar() {
  const [editor] = useLexicalComposerContext();

  const handleInsertTable = () => {
    editor.dispatchCommand(INSERT_TABLE_COMMAND, { columns: '3', rows: '3', includeHeaders: true });
  };

  const handleInsertMath = () => {
    editor.dispatchCommand(INSERT_MATH_COMMAND, { 
      equation: 'a^2 + b^2 = c^2', 
      inline: false 
    });
  };

  return (
    <div style={{ marginBottom: '10px', padding: '10px', background: '#f5f5f5', borderRadius: '8px', display: 'flex', gap: '10px' }}>
      <button 
        onClick={handleInsertTable}
        style={{ padding: '8px 12px', cursor: 'pointer', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
      >
        Insert 3x3 Table
      </button>
      
      <button 
        onClick={handleInsertMath}
        style={{ padding: '8px 12px', cursor: 'pointer', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}
      >
        Insert Math Equation
      </button>
    </div>
  );
}