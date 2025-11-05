import React, { Component } from 'react'
import FoodItem from '../FoodItem/FoodItem';
import menu from "../commonResource/data";
import style from './FoodContainer.module.css'

export default class FoodContainer extends Component {
  render() {
    return (
      <div className={style["foods-container"]}>
        {menu.map((foodItem, index) => {
          const { img, title, price, desc, link } = foodItem;
          return (
            <FoodItem
              key={index}
              // {...foodItem}
              foodItem={foodItem} //pass the whole object as one prop.
            />
          );
        })}
      </div>
    );
  }
}
