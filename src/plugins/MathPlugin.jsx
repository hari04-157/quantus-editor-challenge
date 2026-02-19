// src/plugins/MathPlugin.jsx
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $insertNodes, COMMAND_PRIORITY_EDITOR, createCommand } from 'lexical';
import { useEffect } from 'react';
import { $createMathNode, MathNode } from '../nodes/MathNode';

// Create a custom Lexical command that our Toolbar can trigger
export const INSERT_MATH_COMMAND = createCommand('INSERT_MATH_COMMAND');

export default function MathPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    // Safety check to ensure the node is registered
    if (!editor.hasNodes([MathNode])) {
      throw new Error('MathPlugin: MathNode not registered on editor');
    }

    // Listen for the INSERT_MATH_COMMAND
    return editor.registerCommand(
      INSERT_MATH_COMMAND,
      (payload) => {
        // Create the node and insert it into the Lexical state
        const mathNode = $createMathNode(payload.equation, payload.inline);
        $insertNodes([mathNode]);
        return true; // Command handled
      },
      COMMAND_PRIORITY_EDITOR,
    );
  }, [editor]);

  return null; // Plugins don't render UI directly
}