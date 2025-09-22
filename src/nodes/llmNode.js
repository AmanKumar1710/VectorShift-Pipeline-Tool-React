import { GenericNode } from './GenericNode';
import { Position } from 'reactflow';

export const LLMNode = ({ id, data }) => {
  const label = 'LLM';
  const fields = [];
  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-system`, style: { top: '33.33%' } },
    { type: 'target', position: Position.Left, id: `${id}-prompt`, style: { top: '66.66%' } },
    { type: 'source', position: Position.Right, id: `${id}-response` },
  ];

  return (
    <GenericNode id={id} label={label} fields={fields} handles={handles} initialData={data}>
      <div>This is a LLM.</div>
    </GenericNode>
  );
};
