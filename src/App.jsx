import { useState } from "react";
import styles from "./App.module.css";

const desc = ["Learn React💼", "Apply for Jobs ✈", "Invest your incomes 💰"];

export default function App() {
  const [step, setStep] = useState(1);

  const increment = () => {
    if (step >= 3) {
      return;
    }
    setStep(step + 1);
  };

  const decrement = () => {
    if (step <= 1) {
      return;
    }
    setStep(step - 1);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.stepContainer}>
        <div className={styles.steps}>
          <div
            className={styles.step}
            style={
              step >= 1 ? { backgroundColor: "brown", color: "white" } : {}
            }
          >
            1
          </div>
          <div
            className={styles.step}
            style={
              step >= 2 ? { backgroundColor: "brown", color: "white" } : {}
            }
          >
            2
          </div>
          <div
            className={styles.step}
            style={
              step >= 3 ? { backgroundColor: "brown", color: "white" } : {}
            }
          >
            3
          </div>
        </div>

        <div className={styles.text}>
          <p>
            Step {step}: {desc[step - 1]}
          </p>
        </div>

        <div className={styles.btns}>
          <button onClick={decrement}>👈 Previous</button>
          <button onClick={increment}>Next 👉</button>
        </div>
      </div>
    </div>
  );
}
