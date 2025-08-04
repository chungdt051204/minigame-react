import { use } from "react";
import { useImperativeHandle, useRef } from "react";
export default function Dialog({ result, time, timeRemaining, ref, onReset }) {
  const dialogInside = useRef();
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialogInside.current.showModal();
      },
    };
  });
  return (
    <>
      <dialog ref={dialogInside} className="result-modal" onSubmit={onReset}>
        <h2>{result}</h2>
        <p>
          Thời gian đích:{" "}
          <strong>
            {time} second{time > 1 ? "s" : ""}
          </strong>
        </p>
        <p>
          Thời gian còn lại:{" "}
          <strong>
            {timeRemaining} {timeRemaining > 0 ? "seconds" : "second"}
          </strong>
        </p>
        <form method="dialog">
          <button>Close</button>
        </form>
      </dialog>
    </>
  );
}
