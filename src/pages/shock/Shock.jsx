import React from "react";
import "./shock.scss";
import img from "../../assets/img/query.webp";

const Shock = () => {
    return (
        <main className="quare">
            <img className="quare__poster" src={img} alt="Genuine TRT products" />

            <div className="quare__bottom">
                <a className="quare__btn" href="https://trt-parts.com/рулевая-рейка/7">
                    View details
                </a>

                <a className="quare__site" href="https://trt-parts.com/">
                    trt-parts.com
                </a>
            </div>
        </main>
    );
};

export default Shock;