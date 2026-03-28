const Controls = ({
  onRun,
  onRunAutomatically,
  onPause,
  onReset,
  speed,
  onSpeedChange,
  isPlaying,
  currentStep,
  totalSteps,
  disableRun,
}) => {
  return (
    <div className="engine-panel p-2">
      <div className="d-flex flex-wrap gap-2 align-items-center">
        <button
          className="btn btn-success btn-sm"
          onClick={onRunAutomatically}
          disabled={disableRun}
        >
          Run Automatically
        </button>
        <button className="btn btn-success btn-sm" onClick={onRun} disabled={disableRun}>
          Run
        </button>
        <button
          className="btn btn-warning btn-sm"
          onClick={onPause}
          disabled={!isPlaying}
        >
          Pause
        </button>
        <button className="btn btn-secondary btn-sm" onClick={onReset}>
          Reset
        </button>

        <div className="d-flex align-items-center gap-2 ms-auto">
          <label htmlFor="speedRange" className="small text-slate-300 m-0">
            Speed
          </label>
          <input
            id="speedRange"
            type="range"
            min="1"
            max="10"
            value={speed}
            onChange={(event) => onSpeedChange(Number(event.target.value))}
          />
          <span className="small text-slate-300">
            Step {totalSteps === 0 ? 0 : currentStep + 1}/{totalSteps}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Controls;
