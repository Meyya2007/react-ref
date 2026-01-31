import React, { useState, useEffect, useRef } from 'react'
import { Editor } from '@monaco-editor/react'

const ReactPlayground = () => {
  const [code, setCode] = useState(`<div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-blue-600 text-center mb-6">
          Hello React + Tailwind!
        </h1>
        <p className="text-gray-600 text-center mb-8 text-lg">
          Edit the code on the left to see changes here! Now with Tailwind CSS support.
        </p>
        
        <div className="flex justify-center gap-4 mb-8">
          <button 
            onClick={() => alert('Hello from React!')}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Blue Button
          </button>
          <button 
            onClick={() => alert('Tailwind is working!')}
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
          >
            Green Button
          </button>
          <button 
            onClick={() => alert('Colors work!')}
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          >
            Red Button
          </button>
        </div>
        
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h3 className="text-xl font-semibold mb-4">Tailwind CSS is working!</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-100 p-4 rounded text-center">
              <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-2"></div>
              <p className="text-blue-800">Blue</p>
            </div>
            <div className="bg-green-100 p-4 rounded text-center">
              <div className="w-8 h-8 bg-green-500 rounded-full mx-auto mb-2"></div>
              <p className="text-green-800">Green</p>
            </div>
            <div className="bg-red-100 p-4 rounded text-center">
              <div className="w-8 h-8 bg-red-500 rounded-full mx-auto mb-2"></div>
              <p className="text-red-800">Red</p>
            </div>
          </div>
        </div>
      </div>
    </div>`);
  const iframeRef = useRef(null);

  const compileAndRender = (userCode) => {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <script src="https://cdn.tailwindcss.com"></script>
          <script>
            tailwind.config = {
              theme: {
                extend: {}
              }
            }
          </script>
          <style>
            body { 
              margin: 0; 
              padding: 0;
            }
            #root {
              min-height: 100vh;
            }
          </style>
        </head>
        <body>
          <div id="root"></div>
          <script src="https://unpkg.com/react@17/umd/react.development.js"></script>
          <script src="https://unpkg.com/react-dom@17/umd/react-dom.development.js"></script>
          <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
          <script>
            // Wait for Tailwind to load
            function initializeApp() {
              try {
                const transformedCode = Babel.transform(\`
                  const { useState, useEffect } = React;
                  const App = () => {
                    return (
                      ${userCode}
                    );
                  };
                  ReactDOM.render(React.createElement(App), document.getElementById("root"));
                \`, { presets: ["react"] }).code;

                eval(transformedCode);
              } catch (err) {
                document.getElementById("root").innerHTML = '<div style="padding: 24px; margin: 16px; background-color: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; color: #dc2626;"><h3 style="font-weight: 600; font-size: 18px; margin-bottom: 8px;">Error:</h3><pre style="font-size: 14px; overflow: auto; white-space: pre-wrap;">' + err.message + '</pre></div>';
                console.error(err);
              }
            }

            // Initialize immediately
            if (document.readyState === 'loading') {
              document.addEventListener('DOMContentLoaded', initializeApp);
            } else {
              initializeApp();
            }
          </script>
        </body>
      </html>
    `;

    if (iframeRef.current) {
      iframeRef.current.srcdoc = html;
    }
  };

  useEffect(() => {
    compileAndRender(code);
  }, [code]);

  return (
    <div className="h-screen w-full flex flex-col bg-gray-100">
      <div className="text-lg font-semibold text-center p-3 bg-white border-b shadow-sm">
        React Live Playground
      </div>

      <div className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        {/* Editor Panel */}
        <div className="w-full lg:w-1/2 flex flex-col border-b lg:border-b-0 lg:border-r bg-white h-1/2 lg:h-full">
          <div className="bg-gray-800 text-white px-4 py-2 text-sm font-medium">
            JSX Editor
          </div>
          <div className="flex-1 overflow-hidden">
            <Editor
              height="100%"
              language="javascript"
              value={code}
              onChange={(val) => setCode(val || '')}
              theme="vs-dark"
              options={{
                fontSize: window.innerWidth < 768 ? 12 : 14,
                minimap: { enabled: window.innerWidth >= 1024 },
                wordWrap: 'on',
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                insertSpaces: true,
                formatOnPaste: true,
                formatOnType: true,
              }}
            />
          </div>
        </div>

        {/* Preview Panel */}
        <div className="w-full lg:w-1/2 flex flex-col bg-white h-1/2 lg:h-full">
          <div className="bg-blue-600 text-white px-4 py-2 text-sm font-medium">
            Live Preview
          </div>
          <div className="flex-1 overflow-hidden">
            <iframe
              ref={iframeRef}
              title="Preview"
              sandbox="allow-scripts allow-same-origin"
              className="w-full h-full border-none"
              style={{ minHeight: '0' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReactPlayground