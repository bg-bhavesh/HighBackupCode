import { motion, AnimatePresence } from "framer-motion";

const CallStack = ({ items }) => {
  return (
    <div className="engine-panel p-3 h-100">
      <h3 className="engine-title">Call Stack</h3>
      <div className="engine-scroll mt-3">
        <AnimatePresence>
          {items.length === 0 ? (
            <p className="text-slate-400 small mb-0">Stack is empty.</p>
          ) : (
            [...items].reverse().map((item) => (
              <motion.div
                layout
                key={item}
                className="engine-item stack-item"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
              >
                {item}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CallStack;
