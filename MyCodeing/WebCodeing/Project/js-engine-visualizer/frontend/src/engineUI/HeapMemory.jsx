const isHighlighted = (label, highlightTasks) =>
  (highlightTasks || []).some(
    (task) => task === label || label.includes(task) || task.includes(label)
  );

const HeapMemory = ({ items, highlightTasks = [] }) => {
  return (
    <div className="engine-panel p-3 h-100">
      <h3 className="engine-title">Heap Memory</h3>
      <div className="engine-scroll mt-3">
        {items.length === 0 ? (
          <p className="text-slate-400 small mb-0">No heap references yet.</p>
        ) : (
          items.map((item) => (
            <div
              className={`engine-item ${
                isHighlighted(item, highlightTasks) ? "engine-item-highlight" : ""
              }`}
              key={item}
            >
              {item}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HeapMemory;
