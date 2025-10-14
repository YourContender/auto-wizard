import React from 'react'
import logo from "../images/logo.svg";
import { Link } from "react-router-dom";
import "../index.scss"

export const NotFound = () => {
    return (
        <div className='not-found'>
            <div className="not-found_container">
                <div className="not-found_container-preview">
                    <span>4</span>
                    <img src={logo} alt="" />
                    <span>4</span>
                </div>

                <div className="not-found_container-text">
                    <h1>Ой! Сторінку не знайдено</h1>
                    <span>Схоже, ви заїхали не туди.</span>
                    <span>Але не хвилюйтеся — ми допоможемо повернутися на головну та продовжити шлях.</span>
                    <Link to="/" className="not-found_container-text-btn">Повернутися на головну</Link>
                </div>
            </div>
        </div>
    )
}
