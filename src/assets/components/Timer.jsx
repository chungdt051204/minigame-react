import { useState, useRef } from "react";
import Dialog from "./Dialog";
export default function Timer({ title, time }) {
  //Sử dụng useRef để làm biến trung gian
  const timer = useRef();
  const dialog = useRef();
  //Khái báo useState chứa thời gian còn lại với giá trị ban đầu là thời gian đích
  const [timeRemaining, setTimeRemaining] = useState(time * 1000);
  //Người dùng đang chơi khi thời gian còn lại > 0 và nhỏ hơn thời gian đích
  const timeIsActive = timeRemaining > 0 && timeRemaining < time * 1000;
  //Nếu thời gian còn lại bé hơn hoặc bằng 0 (hết giờ) sẽ thực hiện clear hàm setInterval và hiển dialog
  if (timeRemaining <= 0) {
    clearInterval(timer.current);
    dialog.current.open();
  }
  //Khi người dùng bấm bắt đầu sẽ thực hiện hàm setInterval để bắt đầu đếm ngược
  const handleStart = () => {
    timer.current = setInterval(() => {
      setTimeRemaining((prevTimeRemaining) => prevTimeRemaining - 10);
    }, 10); //Cứ mỗi 10 mili giây sẽ thực thi hàm setInterval và cập nhật lại timeRemaining
  };
  //Khi người dùng bấm dừng cũng sẽ clear hàm setInterval và hiển dialog
  const handleStop = () => {
    clearInterval(timer.current);
    dialog.current.open();
  };
  const handleReset = () => {
    setTimeRemaining(time * 1000);
  };
  const score = Math.round((1 - timeRemaining / (time * 1000)) * 100);
  return (
    <>
      <Dialog
        result={
          timeIsActive && timeRemaining > 0
            ? "Điểm số của bạn:" + score
            : "you lost"
        }
        time={time}
        timeRemaining={timeRemaining / 1000}
        ref={dialog}
        onReset={handleReset}
      />
      <section className="challenge">
        <h2>{title}</h2>
        <div className="challenge-time">
          {time} second{time > 1 ? "s" : ""}
        </div>
        <button onClick={timeIsActive ? handleStop : handleStart}>
          {timeIsActive ? "Stop" : "Start"}
        </button>
        <p className={timeIsActive ? "active" : undefined}>
          {timeIsActive ? "Time is running" : "Timmer active"}
        </p>
      </section>
    </>
  );
}
