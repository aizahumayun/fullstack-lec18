import "./App.css";
import FoodCardCollection from "./Components/FoodCardCollection";
import CardCollection from "./Components/CardCollection";
//  import CardComponent from "./Components/CardComponent";
// import type { CardType } from "./types/types";
// import ParentComponent from "./Components/ParentComponent";

function App() {
  return (
    <>
      <CardCollection />
      {/* <ParentComponent /> */}
      <FoodCardCollection />
    </>
  );
}

export default App;
