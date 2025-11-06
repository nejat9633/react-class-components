import React, { Component } from "react";
import style from "./FoodItem.module.css";
export default class FoodItem extends Component {
  render() {

    const { img, title, price, desc, link } = this.props.foodItem;

    return (
      <div className={style["single-food"]}>
        <div className={style.img}>
          <img src={img} />
        </div>
       
        <div className={style["title-price"]}>
          <h3>{title}</h3>
          <p>${price}</p>
        </div>
       
        <div className={`${style["food-desc"]} ${style.moreOne}`}>
          {desc.length > 250 ? desc.slice(0, 250) + "..." : desc}
        </div>
       
        <div className={`${style["food-desc"]} ${style.more}`}>{desc}</div>

        {link && (
          <div className={style.link}>
            <a href="#">{link}</a>
          </div>
        )}
      </div>
    );
  }
}
