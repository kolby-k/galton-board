import "./App.css";
import ResultContainer from "./features/board/components/ResultContainer";
import GaltonBoard from "./features/board/GaltonBoard";
import Controls from "./features/controls/Controls";
import PersonalLinks from "./features/personalLinks/PersonalLinks";

function App() {
  return (
    <div className="app">
      <PersonalLinks />
      <h1>Galton Board Simulator</h1>
      <Controls />
      <GaltonBoard />
      <ResultContainer />
    </div>
  );
}

export default App;
