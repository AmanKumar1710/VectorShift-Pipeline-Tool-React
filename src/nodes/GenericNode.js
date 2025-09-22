import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const GenericNode = ({ id, label, fields, handles, initialData, children }) => {
  const [fieldValues, setFieldValues] = useState(() => {
    const values = {};
    fields.forEach((field) => {
      values[field.name] = initialData?.[field.name] || '';
    });
    return values;
  });

  const handleChange = (fieldName, value) => {
    setFieldValues((prev) => ({ ...prev, [fieldName]: value }));
  };

  return (
    <div style={{
      width: 220,
      minHeight: 90,
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '8px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      fontSize: '14px',
      color: '#1c2536',
      userSelect: 'none',
    }}>
      <div style={{ fontWeight: '700', marginBottom: '8px' }}>{label}</div>
      <div>
        {fields.map(({ name, label, type, options }) => (
          <div key={name} style={{ marginBottom: '10px' }}>
            <label>
              {label || name}:
              {type === 'select' ? (
                <select
                  value={fieldValues[name]}
                  onChange={(e) => handleChange(name, e.target.value)}
                >
                  {options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={type || 'text'}
                  value={fieldValues[name]}
                  onChange={(e) => handleChange(name, e.target.value)}
                />
              )}
            </label>
          </div>
        ))}
      </div>
      {children && <div style={{ marginTop: '8px', fontStyle: 'italic', color: '#555' }}>{children}</div>}
      {handles.map(({ type, position, id: handleId, style }) => (
        <Handle
          key={handleId}
          type={type}
          position={position}
          id={handleId}
          style={{ ...style, backgroundColor: '#3f51b5' }}
        />
      ))}
    </div>
  );
};
