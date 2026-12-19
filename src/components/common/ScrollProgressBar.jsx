import { useScrollProgress } from "../../hooks/useMotion";

export default function ScrollProgressBar() {
  const progress = useScrollProgress();
  return (
    <div
      className="scroll-progress-bar"
      aria-hidden="true"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}
