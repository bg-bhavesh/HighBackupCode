import { motion, AnimatePresence } from "framer-motion";

const isHighlighted = (label, highlightTasks) =>
  (highlightTasks || []).some(
    (task) => task === label || label.includes(task) || task.includes(label)
  );

const WebAPI = ({ items, highlightTasks = [] }) => {
  const renderLabel = (item) => {
    const label = item.label || item;
    if (item && typeof item === "object" && typeof item.remainingMs === "number") {
      return `${label} (${item.remainingMs}ms left)`;
    }
    return label;
  };

  return (
    <div className="engine-panel p-3 h-100">
      <h3 className="engine-title">Web APIs</h3>
      <div className="engine-scroll mt-3">
        <AnimatePresence>
          {items.length === 0 ? (
            <p className="text-slate-400 small mb-0">No active web API tasks.</p>
          ) : (
            items.map((item) => (
              <motion.div
                layout
                key={item.id || item}
                className={`engine-item ${
                  isHighlighted(item.label || item, highlightTasks)
                    ? "engine-item-highlight"
                    : ""
                }`}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
              >
                {renderLabel(item)}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WebAPI;
