import "./App.css";
import Tittle from "./Tittle.jsx";
import ProductTab from "./ProductTab.jsx";
import MsgBox from "./MsgBox.jsx";

function App() {
  return (
    <>
      <MsgBox name="Tushar" textColor="yellow" />
      <ProductTab />
    </>
  );
}

export default App;