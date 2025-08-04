import { useState } from "react";

export default function Header() {
  //Cập nhật thời gian thực qua mỗi giây
  const [t, setT] = useState("");
  setInterval(() => {
    const d = new Date();
    setT(
      d.getHours() +
        " " +
        "giờ" +
        " " +
        d.getMinutes() +
        " " +
        "phút" +
        " " +
        d.getSeconds() +
        " " +
        "giây"
    );
  }, 1000);
  return (
    <header>
      <h1>
        Đếm ngược <em>căn thời gian</em>
      </h1>
      <p>Thử tài với ước lượng thời gian</p>
      <p>
        Thời gian hiện tại: <strong>{t}</strong>
      </p>
    </header>
  );
}
