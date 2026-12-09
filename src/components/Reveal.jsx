import useInView from '../hooks/useInView';

// Slides content in with an ease when it scrolls into view. from: left | right | up
export default function Reveal({ from = 'up', delay = 0, as: Tag = 'div', className = '', children }) {
  const [ref, seen] = useInView();
  return (
    <Tag ref={ref} className={`reveal from-${from} ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
