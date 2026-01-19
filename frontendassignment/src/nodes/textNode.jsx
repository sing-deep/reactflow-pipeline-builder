import { useState, useEffect, useCallback, useRef } from 'react';
import { ParentNode } from '../assignment/ParentNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [nodeHeight, setNodeHeight] = useState("auto");
  const [nodeWidth, setNodeWidth] = useState(260);
  const [inputHandles, setInputHandles] = useState([]);
  const textareaRef = useRef();

  // Extract variables from text like {{variable}}
  const extractVariables = useCallback((text) => {
    const variableRegex = /\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;
    const variables = [];
    let match;
    
    while ((match = variableRegex.exec(text)) !== null) {
      const varName = match[1]; // Capture group 1
      if (!variables.includes(varName)) {
        variables.push(varName);
      }
    }
    return variables;
  }, []);

  // Update handles when text changes
  useEffect(() => {
    const variables = extractVariables(currText);
    setInputHandles(variables.map(varName => ({ id: varName })));
  }, [currText, extractVariables]);

  // Auto-resize textarea and node width
  useEffect(() => {
  const textarea = textareaRef.current;
  if (!textarea) return;

  const lines = currText.split('\n');
  const longestLine = lines.reduce(
    (max, line) => Math.max(max, line.length),
    0
  );

  const charWidth = 8; // px per char
  const padding = 80;  // node padding + handles

  const calculatedWidth = longestLine * charWidth + padding;

  const newWidth = Math.min(
    480,                 // max width
    Math.max(260, calculatedWidth) // min width
  );

  setNodeWidth(newWidth);
}, [currText]);

   // Auto-resize textarea and node height
useEffect(() => {
  const textarea = textareaRef.current;
  if (!textarea) return;

  textarea.style.height = 'auto'; // reset
  textarea.style.height = `${textarea.scrollHeight}px`; // grow

  const extra = 140; // title + padding + variables
  setNodeHeight(
    Math.min(420, textarea.scrollHeight + extra)
  );
}, [currText]);



const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <ParentNode
      id={id}
      data={{ text: currText }}
      type="text"
      title="Text"
      color="#ef4444"
      inputHandles={inputHandles}  // Dynamic handles from variables
      outputHandles={[{ id: 'output' }]}
       width={nodeWidth}
       height={nodeHeight}
    >
      <div className="w-full flex flex-col">
        <label className="text-xs font-medium text-gray-700 mb-1 block">
          Text Template:
        </label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          className="w-full p-2 text-sm bg-gray-50 border border-gray-200 rounded-md  focus:outline-gray-400 resize-none overflow-hidden font-mono text-gray-900 placeholder-gray-500 leading-relaxed "
          placeholder="Enter variable"
          
        />
        
        {inputHandles.length > 0 && (
          <div className="mt-2 pt-1">
            <span className="text-xs text-gray-500">
              Variables: {inputHandles.map(h => `{{${h.id}}}`).join(', ')}
            </span>
          </div>
        )}
      </div>
    </ParentNode>
  );
};
