// src/App.jsx
import Editor from './editor/Editor';

function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
      <h2>Quantus Hiring Challenge: Editor</h2>
      <Editor />
    </div>
  );
}

export default App;