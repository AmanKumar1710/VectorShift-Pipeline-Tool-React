import { GenericNode } from './GenericNode';
import { Position } from 'reactflow';

export const CustomNode1 = ({ id, data }) => {
  const label = 'Custom Node 1';
  const fields = [
    { name: 'customField1', label: 'Field 1', type: 'text' },
    { name: 'customField2', label: 'Field 2', type: 'select', options: ['A', 'B', 'C'] },
  ];
  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-in` },
    { type: 'source', position: Position.Right, id: `${id}-out` },
  ];
  return <GenericNode id={id} label={label} fields={fields} handles={handles} initialData={data} />;
};
