import { CurrentMessage } from "./CurrentMessage";
import { Button as PagingButton } from "./Button";
import { Step } from "./Step";
import { messages } from "../data/messages";
import { useState } from "react";

export function MainUI() {
  const [step, setStep] = useState(0);
  function handleClick(d) {
    return () => {
      setStep((step) => {
        return Math.min(Math.max(0, step + d), 2);
      });
    };
  }

  return (
    <div className="steps">
      <div className="numbers">
        <Step num={1} currentStep={step} />
        <Step num={2} currentStep={step} />
        <Step num={3} currentStep={step} />
      </div>

      <CurrentMessage message={messages[step]} />

      <div className="buttons">
        <PagingButton onClick={handleClick(-1)} content="Previous" />
        <PagingButton onClick={handleClick(1)} content="Next" />
      </div>
    </div>
  );
}
