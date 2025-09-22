import { GenericNode } from './GenericNode';
import { Position } from 'reactflow';

export const CustomNode3 = ({ id, data }) => {
  const label = 'Custom Node 3';
  const fields = [
    { name: 'value', label: 'Value', type: 'text' },
  ];
  const handles = [
    { type: 'target', position: Position.Top, id: `${id}-top` },
    { type: 'source', position: Position.Bottom, id: `${id}-bottom` },
  ];
  return <GenericNode id={id} label={label} fields={fields} handles={handles} initialData={data} />;
};
