// src/nodes/EquationComponent.jsx
import { useState, useRef, useEffect } from 'react';
import katex from 'katex';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useLexicalNodeSelection } from '@lexical/react/useLexicalNodeSelection';
import { $getNodeByKey } from 'lexical';

export default function EquationComponent({ equation, inline, nodeKey }) {
  const [editor] = useLexicalComposerContext();
  const [isSelected, setSelected, clearSelection] = useLexicalNodeSelection(nodeKey);
  const [isEditing, setIsEditing] = useState(false);
  const [equationValue, setEquationValue] = useState(equation);
  const inputRef = useRef(null);

  // --- NEW: Safe rendering with a try/catch block to prevent crashes ---
  let html = '';
  try {
    html = katex.renderToString(equationValue || '', {
      displayMode: !inline,
      errorColor: '#cc0000',
      output: 'html',
      strict: 'ignore',
    });
  } catch (error) {
    // If the math is temporarily invalid (like a dangling '^'), show it as red text
    html = `<span style="color: #cc0000;">${equationValue}</span>`;
  }

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    setIsEditing(false);
    editor.update(() => {
      const node = $getNodeByKey(nodeKey);
      if (node) {
        node.setEquation(equationValue);
      }
    });
  };

  return (
    <span 
      onClick={() => setIsEditing(true)}
      style={{ 
        cursor: 'pointer', 
        padding: '2px', 
        border: isSelected ? '2px solid blue' : '2px solid transparent',
        display: inline ? 'inline-block' : 'block',
        textAlign: inline ? 'left' : 'center'
      }}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          value={equationValue}
          onChange={(e) => setEquationValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          style={{ width: '150px', padding: '4px' }}
        />
      ) : (
        <span dangerouslySetInnerHTML={{ __html: html }} />
      )}
    </span>
  );
}