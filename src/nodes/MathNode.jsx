// src/nodes/MathNode.jsx
import { DecoratorNode } from 'lexical';
import EquationComponent from './EquationComponent';

export class MathNode extends DecoratorNode {
  __equation;
  __inline;

  static getType() {
    return 'math';
  }

  static clone(node) {
    return new MathNode(node.__equation, node.__inline, node.__key);
  }

  constructor(equation, inline, key) {
    super(key);
    this.__equation = equation;
    this.__inline = inline;
  }

  // --- NEW: This method allows us to edit the equation after it's created ---
  setEquation(equation) {
    const writable = this.getWritable();
    writable.__equation = equation;
  }

  static importJSON(serializedNode) {
    return $createMathNode(serializedNode.equation, serializedNode.inline);
  }

  exportJSON() {
    return {
      equation: this.__equation,
      inline: this.__inline,
      type: 'math',
      version: 1,
    };
  }

  createDOM() {
    return document.createElement(this.__inline ? 'span' : 'div');
  }

  updateDOM() {
    return false;
  }

  decorate() {
    return (
      <EquationComponent
        equation={this.__equation}
        inline={this.__inline}
        nodeKey={this.getKey()}
      />
    );
  }
}

export function $createMathNode(equation = '', inline = false) {
  return new MathNode(equation, inline);
}

export function $isMathNode(node) {
  return node instanceof MathNode;
}