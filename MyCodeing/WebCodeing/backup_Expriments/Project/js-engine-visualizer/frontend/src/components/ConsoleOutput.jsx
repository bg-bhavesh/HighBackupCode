const ConsoleOutput = ({ output }) => {
  return (
    <div className="engine-panel p-3 h-100">
      <h3 className="engine-title">Console Output</h3>
      <div className="engine-scroll mt-3">
        {output.length === 0 ? (
          <p className="text-slate-400 small mb-0">Console is empty.</p>
        ) : (
          output.map((line, index) => (
            <div className="console-line" key={`${line}-${index}`}>
              {line}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ConsoleOutput;
