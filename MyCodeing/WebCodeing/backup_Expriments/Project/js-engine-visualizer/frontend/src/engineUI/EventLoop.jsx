import { motion } from "framer-motion";

const EventLoop = ({ active }) => {
  return (
    <div
      className={`engine-panel p-3 h-100 d-flex flex-column justify-content-center align-items-center ${
        active ? "event-loop-panel-active" : ""
      }`}
    >
      <h3 className="engine-title">Event Loop</h3>
      <motion.div
        className={`event-loop-orb ${active ? "active" : ""}`}
        animate={
          active
            ? {
                scale: [1, 1.12, 1],
                rotate: [0, 3, -3, 0],
              }
            : { scale: 1, rotate: 0 }
        }
        transition={{
          duration: active ? 0.9 : 0.3,
          repeat: active ? Infinity : 0,
        }}
      >
        {active ? "Processing" : "Idle"}
      </motion.div>
    </div>
  );
};

export default EventLoop;
