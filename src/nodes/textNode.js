import { useState, useMemo } from 'react';
import { Handle, Position } from 'reactflow';

function extractVariables(text) {
  // Finds all {{variable}} occurrences with valid JS variable names
  const re = /{{\s*([a-zA-Z_$][a-zA-Z_$0-9]*)\s*}}/g;
  const variables = [];
  let match;
  while ((match = re.exec(text))) {
    if (!variables.includes(match[1])) {
      variables.push(match[1]);
    }
  }
  return variables;
}

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  
  // Extract variables from text
  const variables = useMemo(() => extractVariables(currText), [currText]);

  // Auto-size logic: grow width and height with text length
  const minWidth = 220;
  const minHeight = 90;
  const width = Math.max(minWidth, 18 * Math.max(...currText.split('\n').map(line => line.length), 1));
  const height = Math.max(minHeight, 30 + 22 * currText.split('\n').length);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <div style={{
      width,
      height,
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '8px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      fontSize: '14px',
      color: '#1c2536',
      userSelect: 'none',
      transition: 'width 0.2s, height 0.2s',
      position: 'relative'
    }}>
      <div style={{ fontWeight: '700', marginBottom: '8px' }}>Text</div>
      <div>
        <label>
          Text:
          <textarea
            value={currText}
            onChange={handleTextChange}
            style={{
              width: '100%',
              minHeight: '40px',
              resize: 'none',
              fontSize: '14px',
              padding: '6px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              backgroundColor: '#f7f9fc',
              marginTop: '4px'
            }}
            rows={currText.split('\n').length}
          />
        </label>
      </div>
      {/* Handles for detected variables */}
      {variables.map((varName, idx) => (
        <Handle
          key={varName}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{
            top: `${35 + idx * 22}px`,
            left: '-10px',
            backgroundColor: '#3f51b5'
          }}
        />
      ))}
      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ backgroundColor: '#3f51b5' }}
      />
    </div>
  );
};
