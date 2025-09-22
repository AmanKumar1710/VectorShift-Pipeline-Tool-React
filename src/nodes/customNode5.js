import { GenericNode } from './GenericNode';
import { Position } from 'reactflow';

export const CustomNode5 = ({ id, data }) => {
  const label = 'Custom Node 5';
  const fields = [
    { name: 'flag', label: 'Flag', type: 'select', options: ['Yes', 'No'] },
  ];
  const handles = [
    { type: 'target', position: Position.Top, id: `${id}-top` },
    { type: 'target', position: Position.Left, id: `${id}-left` },
    { type: 'source', position: Position.Right, id: `${id}-right` },
  ];
  return <GenericNode id={id} label={label} fields={fields} handles={handles} initialData={data} />;
};
