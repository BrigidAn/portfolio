import type { ReactNode } from "react";
import { useInView } from "../hooks/useInView";

type RevealProps = {
  children: ReactNode;
};

function Reveal({ children }: RevealProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className={`reveal ${isVisible ? "is-visible" : ""}`}>
      {children}
    </div>
  );
}

export default Reveal;