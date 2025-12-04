import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FolderProps {
  name: string;
  color?: string;
  children?: React.ReactNode;
  defaultOpen?: boolean;
}

const Folder = ({ name, color = '#60a5fa', children, defaultOpen = false }: FolderProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="mb-4">
      <motion.div
        className="cursor-pointer select-none"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="relative w-48 h-32">
          {/* Back of folder */}
          <motion.div
            className="absolute inset-0 rounded-lg shadow-lg"
            style={{ backgroundColor: color }}
            animate={{
              rotateX: isOpen ? -20 : 0,
              transformOrigin: 'bottom',
            }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Folder tab */}
          <div
            className="absolute -top-3 left-4 w-16 h-4 rounded-t-md"
            style={{ backgroundColor: color }}
          />
          
          {/* Front of folder */}
          <motion.div
            className="absolute inset-0 rounded-lg shadow-lg flex items-center justify-center"
            style={{ 
              backgroundColor: color,
              filter: 'brightness(1.1)',
            }}
            animate={{
              rotateX: isOpen ? 60 : 0,
              y: isOpen ? -20 : 0,
              transformOrigin: 'bottom',
            }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-white font-semibold text-lg drop-shadow-md">
              {name}
            </span>
          </motion.div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && children && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mt-4 ml-4 pl-4 border-l-2 border-white/20"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Folder;
