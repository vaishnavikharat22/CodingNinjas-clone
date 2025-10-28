import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CodeEditor = ({ 
  initialCode = '', 
  language = 'javascript',
  onCodeChange,
  onRunCode,
  className = '' 
}) => {
  const [code, setCode] = useState(initialCode);
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState('');
  const [errors, setErrors] = useState([]);
  const [theme, setTheme] = useState('dark');
  const [fontSize, setFontSize] = useState(14);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const editorRef = useRef(null);

  const mockInitialCode = `// Welcome to the Interactive Code Editor
// Let's start with a simple React component

import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div className="counter">
      <h2>Counter: {count}</h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}

export default Counter;

// Try modifying this code and click "Run" to see the results!
// Challenge: Add a reset button that sets count back to 0`;

  useEffect(() => {
    if (!code && mockInitialCode) {
      setCode(mockInitialCode);
    }
  }, []);

  const handleCodeChange = (e) => {
    const newCode = e?.target?.value;
    setCode(newCode);
    onCodeChange?.(newCode);
    
    // Simple syntax error detection
    checkSyntaxErrors(newCode);
  };

  const checkSyntaxErrors = (codeText) => {
    const newErrors = [];
    const lines = codeText?.split('\n');
    
    lines?.forEach((line, index) => {
      // Simple bracket matching
      const openBrackets = (line?.match(/\{/g) || [])?.length;
      const closeBrackets = (line?.match(/\}/g) || [])?.length;
      
      if (openBrackets !== closeBrackets && line?.trim() !== '') {
        newErrors?.push({
          line: index + 1,
          message: 'Mismatched brackets',
          type: 'syntax'
        });
      }
      
      // Check for missing semicolons (simple check)
      if (line?.trim()?.match(/^(const|let|var|return).*[^;{}]$/) && !line?.includes('//')) {
        newErrors?.push({
          line: index + 1,
          message: 'Missing semicolon',
          type: 'warning'
        });
      }
    });
    
    setErrors(newErrors);
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput('Running code...\n');
    
    // Simulate code execution
    setTimeout(() => {
      const mockOutput = `✅ Code executed successfully!

Component rendered:
- Counter component initialized
- State management working
- Event handlers attached
- UI elements rendered

Performance metrics:
- Execution time: 45ms
- Memory usage: 2.3MB
- No runtime errors detected

🎉 Great job! Your React component is working perfectly.`;
      
      setOutput(mockOutput);
      setIsRunning(false);
      onRunCode?.(code);
    }, 2000);
  };

  const handleFormatCode = () => {
    // Simple code formatting
    const formatted = code?.split('\n')?.map(line => {
        let indentLevel = 0;
        const trimmed = line?.trim();
        
        if (trimmed?.includes('{')) indentLevel++;
        if (trimmed?.includes('}')) indentLevel--;
        
        return '  '?.repeat(Math.max(0, indentLevel)) + trimmed;
      })?.join('\n');
    
    setCode(formatted);
  };

  const getLineNumbers = () => {
    const lines = code?.split('\n');
    return lines?.map((_, index) => index + 1);
  };

  const shortcuts = [
    { key: 'Ctrl+S', action: 'Save' },
    { key: 'Ctrl+R', action: 'Run Code' },
    { key: 'Ctrl+/', action: 'Comment' },
    { key: 'Ctrl+F', action: 'Find' }
  ];

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Editor Header */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-muted/30">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="Code" size={16} className="text-brand-cyan" />
            <span className="text-sm font-medium text-foreground">Code Editor</span>
          </div>
          
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <span className="px-2 py-1 bg-brand-cyan/10 text-brand-cyan rounded">
              {language}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-8 h-8"
          >
            <Icon name={theme === 'dark' ? 'Sun' : 'Moon'} size={14} />
          </Button>

          {/* Font Size */}
          <select
            value={fontSize}
            onChange={(e) => setFontSize(parseInt(e?.target?.value))}
            className="text-xs bg-background border border-border rounded px-2 py-1"
          >
            <option value={12}>12px</option>
            <option value={14}>14px</option>
            <option value={16}>16px</option>
            <option value={18}>18px</option>
          </select>

          {/* Format Code */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFormatCode}
            iconName="AlignLeft"
            className="text-xs"
          >
            Format
          </Button>

          {/* Run Code */}
          <Button
            variant="default"
            size="sm"
            onClick={handleRunCode}
            loading={isRunning}
            iconName="Play"
            iconPosition="left"
            className="bg-accent hover:bg-accent/90"
          >
            Run
          </Button>
        </div>
      </div>
      {/* Editor Content */}
      <div className="flex h-96">
        {/* Line Numbers */}
        {showLineNumbers && (
          <div className="w-12 bg-muted/20 border-r border-border p-2 text-xs text-muted-foreground font-mono">
            {getLineNumbers()?.map(num => (
              <div key={num} className="h-5 flex items-center justify-end pr-2">
                {num}
              </div>
            ))}
          </div>
        )}

        {/* Code Area */}
        <div className="flex-1 relative">
          <textarea
            ref={editorRef}
            value={code}
            onChange={handleCodeChange}
            className={`
              w-full h-full p-4 font-mono resize-none border-none outline-none
              ${theme === 'dark' ?'bg-gray-900 text-gray-100' :'bg-white text-gray-900'
              }
            `}
            style={{ fontSize: `${fontSize}px`, lineHeight: '1.4' }}
            placeholder="Start coding here..."
            spellCheck={false}
          />

          {/* Error Indicators */}
          {errors?.length > 0 && (
            <div className="absolute top-2 right-2">
              <div className="bg-red-500 text-white text-xs px-2 py-1 rounded flex items-center space-x-1">
                <Icon name="AlertCircle" size={12} />
                <span>{errors?.length} error{errors?.length > 1 ? 's' : ''}</span>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Error List */}
      {errors?.length > 0 && (
        <div className="border-t border-border p-3 bg-red-50 dark:bg-red-900/20">
          <h4 className="text-sm font-medium text-red-800 dark:text-red-200 mb-2">
            Code Issues:
          </h4>
          <div className="space-y-1">
            {errors?.map((error, index) => (
              <div key={index} className="flex items-center space-x-2 text-xs">
                <Icon 
                  name={error?.type === 'warning' ? 'AlertTriangle' : 'AlertCircle'} 
                  size={12} 
                  className={error?.type === 'warning' ? 'text-yellow-500' : 'text-red-500'}
                />
                <span className="text-muted-foreground">
                  Line {error?.line}: {error?.message}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Output Panel */}
      {output && (
        <div className="border-t border-border">
          <div className="flex items-center justify-between p-3 bg-muted/30">
            <div className="flex items-center space-x-2">
              <Icon name="Terminal" size={16} className="text-accent" />
              <span className="text-sm font-medium text-foreground">Output</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOutput('')}
              className="w-6 h-6"
            >
              <Icon name="X" size={12} />
            </Button>
          </div>
          <div className="p-4 bg-gray-900 text-green-400 font-mono text-sm max-h-32 overflow-y-auto">
            <pre className="whitespace-pre-wrap">{output}</pre>
          </div>
        </div>
      )}
      {/* Keyboard Shortcuts */}
      <div className="border-t border-border p-3 bg-muted/10">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Keyboard Shortcuts:</span>
          <div className="flex items-center space-x-4">
            {shortcuts?.map((shortcut, index) => (
              <div key={index} className="flex items-center space-x-1 text-xs text-muted-foreground">
                <kbd className="px-1 py-0.5 bg-muted rounded text-xs">{shortcut?.key}</kbd>
                <span>{shortcut?.action}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;