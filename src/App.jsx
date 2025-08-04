import Header from "./assets/components/Header";
import Player from "./assets/components/Player";
import Timer from "./assets/components/Timer";
function App() {
  return (
    <>
      <Header />
      <Player />
      <div id="challenges">
        <Timer level={"LEVEL 1"} time={1}></Timer>
        <Timer level={"LEVEL 2"} time={5}></Timer>
        <Timer level={"LEVEL 3"} time={10}></Timer>
        <Timer level={"LEVEL 4"} time={15}></Timer>
      </div>
    </>
  );
}

export default App;
