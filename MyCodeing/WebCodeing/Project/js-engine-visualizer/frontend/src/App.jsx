import { useEffect, useMemo, useState } from "react";
import CodeEditor from "./components/CodeEditor";
import Controls from "./components/Controls";
import ConsoleOutput from "./components/ConsoleOutput";
import CallStack from "./engineUI/CallStack";
import WebAPI from "./engineUI/WebAPI";
import HeapMemory from "./engineUI/HeapMemory";
import MicrotaskQueue from "./engineUI/MicrotaskQueue";
import CallbackQueue from "./engineUI/CallbackQueue";
import EventLoop from "./engineUI/EventLoop";
import {
  defaultCode,
  emptyEngineState,
  speedToInterval,
} from "./store/simulationStore";
import { simulateCode } from "./services/api";

const App = () => {
  const [code, setCode] = useState(defaultCode);
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [speed, setSpeed] = useState(5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState("");
  const [editorError, setEditorError] = useState("");
  const [hasEditorErrors, setHasEditorErrors] = useState(false);

  const hasSteps = steps.length > 0;
  const currentStep = hasSteps ? steps[currentStepIndex] : null;
  const currentState = currentStep?.state || emptyEngineState;
  const transitions = currentStep?.transitions || [];
  const incomingHighlights = {
    webAPIs: transitions
      .filter((transition) => transition.to === "webAPIs")
      .map((transition) => transition.task),
    heapMemory: transitions
      .filter((transition) => transition.to === "heapMemory")
      .map((transition) => transition.task),
    microtaskQueue: transitions
      .filter((transition) => transition.to === "microtaskQueue")
      .map((transition) => transition.task),
    callbackQueue: transitions
      .filter((transition) => transition.to === "callbackQueue")
      .map((transition) => transition.task),
  };

  const statusLabel = useMemo(() => {
    if (error) return `Error: ${error}`;
    if (editorError) return `Editor Error: ${editorError}`;
    if (!hasSteps) return "Ready";
    return currentStep?.message || "Ready";
  }, [error, editorError, hasSteps, currentStep]);

  const advanceStep = () => {
    setCurrentStepIndex((prev) => {
      if (prev >= steps.length - 1) {
        setIsPlaying(false);
        return prev;
      }
      return prev + 1;
    });
  };

  useEffect(() => {
    if (!isPlaying || !hasSteps) {
      return undefined;
    }

    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speedToInterval(speed));

    return () => clearInterval(interval);
  }, [isPlaying, hasSteps, speed, steps.length]);

  const fetchSimulation = async () => {
    if (hasEditorErrors) {
      setError("Fix editor errors before running simulation.");
      setIsPlaying(false);
      return false;
    }

    setError("");

    try {
      const payload = await simulateCode(code);
      setSteps(payload.steps || []);
      setCurrentStepIndex(0);
      return true;
    } catch (runError) {
      setError(runError.message);
      setSteps([]);
      setCurrentStepIndex(0);
      return false;
    }
  };

  const handleRunAutomatically = async () => {
    setIsPlaying(false);
    const ok = await fetchSimulation();
    if (ok) {
      setIsPlaying(true);
    }
  };

  const handleRun = async () => {
    setIsPlaying(false);
    if (!hasSteps) {
      await fetchSimulation();
      return;
    }
    advanceStep();
  };

  const handlePause = () => setIsPlaying(false);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
    setSteps([]);
    setError("");
  };

  const handleEditorValidate = (markers) => {
    const errors = (markers || []).filter((marker) => marker.severity >= 8);
    setHasEditorErrors(errors.length > 0);
    setEditorError(errors.length > 0 ? errors[0].message : "");
    if (errors.length === 0) {
      setError("");
    }
  };

  return (
    <div className="container-fluid py-2 app-fit">
      <div className="mb-2">
        <h1 className="engine-heading">JS Engine Lab</h1>
        <p className="engine-subtitle mb-0">
          Sync first, then microtasks, then timers via event loop.
        </p>
        <p className="engine-subtitle mb-0">{statusLabel}</p>
      </div>

      <div className="row">
        <div className="col-lg-6 mb-2">
          <CodeEditor
            code={code}
            onChange={setCode}
            activeLine={currentStep?.activeLine || null}
            onValidate={handleEditorValidate}
          />
        </div>

        <div className="col-lg-6 mb-2">
          <div className=" col-lg-2 JSMEMORY">
            <p>JS MEMORY</p>
          </div>
          <div className="row g-2">
            <div className="col-4 ml-3 HeapMemory">
              <HeapMemory
                items={currentState.heapMemory}
                highlightTasks={incomingHighlights.heapMemory}
              />
            </div>

            <div className="col-4 ml-3 CallStack">
              <CallStack items={currentState.callStack} />
            </div>

            <div className="col-3 ml-6 WebAPI">
              <WebAPI
                items={currentState.webAPIs}
                highlightTasks={incomingHighlights.webAPIs}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row g-2 mb-2">
        <div className="col-5">
          <Controls
            onRun={handleRun}
            onRunAutomatically={handleRunAutomatically}
            onPause={handlePause}
            onReset={handleReset}
            speed={speed}
            onSpeedChange={setSpeed}
            isPlaying={isPlaying}
            currentStep={currentStepIndex}
            totalSteps={steps.length}
            disableRun={hasEditorErrors}
          />
        </div>
      </div>

      <div className="row g-2 mb-2">
        <div className="col-lg-5">
          <ConsoleOutput output={currentState.consoleOutput} />
        </div>
      </div>

      <div className="row g-2 queue-row ">
        <div className="col-md-5">
          <MicrotaskQueue
            items={currentState.microtaskQueue}
            highlightTasks={incomingHighlights.microtaskQueue}
          />
        </div>
        <div className="col-md-2">
          <EventLoop active={Boolean(currentStep?.activeEventLoop)} />
        </div>
        <div className="col-md-5">
          <CallbackQueue
            items={currentState.callbackQueue}
            highlightTasks={incomingHighlights.callbackQueue}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
