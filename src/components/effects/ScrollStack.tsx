import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollStackProps {
  children: React.ReactNode[];
  className?: string;
}

const ScrollStack = ({ children, className = '' }: ScrollStackProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setContainerHeight(children.length * 100);
    }
  }, [children.length]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{ height: `${containerHeight}vh` }}
    >
      {children.map((child, index) => (
        <ScrollStackItem
          key={index}
          index={index}
          total={children.length}
          containerRef={containerRef}
        >
          {child}
        </ScrollStackItem>
      ))}
    </div>
  );
};

interface ScrollStackItemProps {
  children: React.ReactNode;
  index: number;
  total: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

const ScrollStackItem = ({ children, index, total, containerRef }: ScrollStackItemProps) => {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const segmentStart = index / total;
  const segmentEnd = (index + 1) / total;

  const y = useTransform(
    scrollYProgress,
    [segmentStart, segmentEnd],
    ['0%', '-100%']
  );

  const scale = useTransform(
    scrollYProgress,
    [segmentStart, segmentEnd],
    [1, 0.9]
  );

  const opacity = useTransform(
    scrollYProgress,
    [segmentStart, segmentEnd - 0.05, segmentEnd],
    [1, 1, 0]
  );

  return (
    <motion.div
      className="sticky top-0 w-full min-h-screen flex items-center justify-center"
      style={{
        y: index === total - 1 ? 0 : y,
        scale,
        opacity,
        zIndex: total - index,
      }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollStack;
