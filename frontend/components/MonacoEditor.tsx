"use client";
import Editor from '@monaco-editor/react';

function MyCodingSpace() {
  return (
    <div style={{ height: '100vh', width: '100%', backgroundColor: '#1e1e1e' }}>
      <Editor
        height="100%"
        defaultLanguage="javascript" // Tells Monaco to use JS syntax highlighting & autocomplete
        defaultValue="console.log('Hello from Monaco!');"
        theme="vs-dark" // The classic VS Code dark theme
        options={{
          minimap: { enabled: true }, // The tiny code map on the right
          fontSize: 14,
          wordWrap: 'on',
          automaticLayout: true, // Crucial: helps the editor resize if the window changes
          formatOnPaste: true,
          formatOnType: true,
          scrollBeyondLastLine: false,
        }}
      />
    </div>
  );
}

export default MyCodingSpace;