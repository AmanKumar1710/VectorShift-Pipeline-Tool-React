import { GenericNode } from './GenericNode';
import { Position } from 'reactflow';

export const CustomNode4 = ({ id, data }) => {
  const label = 'Custom Node 4';
  const fields = [
    { name: 'text', label: 'Text', type: 'text' },
    { name: 'mode', label: 'Mode', type: 'select', options: ['Auto', 'Manual'] },
  ];
  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-left` },
    { type: 'source', position: Position.Right, id: `${id}-right` },
  ];
  return <GenericNode id={id} label={label} fields={fields} handles={handles} initialData={data} />;
};
