import { Component } from "react";
import Header from "./Header/Header";
import FoodContainer from "./FoodContainer/FoodContainer";

class App extends Component {
  render() {
    return (
      <div className="all-container">
        <Header />
        <FoodContainer/>
      </div>
    );
  }
}

export default App;
