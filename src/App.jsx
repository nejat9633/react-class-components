import { Component, useState } from "react";
import FoodItem from "./FoodItem/FoodItem";
import menu from "./commonResource/data";
import Header from "./Header/Header";

class App extends Component {
  render() {
    return (
      <div className="all-container">
        <Header />
        <div className="foods-container ">
          {menu.map((foodItem,index) => {
            const {img, title, price, desc } = foodItem;

            return (
              <FoodItem
                key={index}
                // {...foodItem} 
                foodItem={foodItem} //pass the whole object as one prop.
              />
            );

          })}
        </div>
      </div>
    );
  }
}

export default App;
