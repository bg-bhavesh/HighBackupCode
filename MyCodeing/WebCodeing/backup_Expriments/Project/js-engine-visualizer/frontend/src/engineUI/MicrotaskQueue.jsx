const isHighlighted = (label, highlightTasks) =>
  (highlightTasks || []).some(
    (task) => task === label || label.includes(task) || task.includes(label)
  );

const MicrotaskQueue = ({ items, highlightTasks = [] }) => {
  return (
    <div className="engine-panel p-3 h-100">
      <h3 className="engine-title">Microtask Queue</h3>
      <div className="engine-scroll mt-3">
        {items.length === 0 ? (
          <p className="text-slate-400 small mb-0">No microtasks queued.</p>
        ) : (
          items.map((task) => (
            <div
              className={`engine-item ${
                isHighlighted(task.label || task, highlightTasks)
                  ? "engine-item-highlight"
                  : ""
              }`}
              key={task.id || task.label || task}
            >
              {task.label || task}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MicrotaskQueue;
