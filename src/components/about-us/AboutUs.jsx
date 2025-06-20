import React from 'react';
import about from "../../images/about.webp"
import "./AboutUs.scss";
import { Advantage } from '../advantage/Advantage';
import { reviewsURL } from '../../data';

export const AboutUs = () => {
    return (
        <section className="about">
            <div className="about__content">
                <div className="about__content-descr">
                    <span>
                        СТО "AutoWizard" вітає вас! Ми молода команда амбітних майстрів своєї справи, вирішимо питання будь якої складності 
                        по Вашому автомобілю.
                    </span>
                    <span>  
                        Наш досвід здобутий протягом років дозволяє нам надавати високоякісні послуги по ремонту та технічному 
                        обслуговуванню усіх марок автомобілів. Нашим пріорітетом завжди є та буде - щоб Ваш автомобіль, після 
                        нашого ремонту працював бездоганно та безпечно.
                    </span>
                    <span>
                        Для нас важливою сладовою успіху є наша репутація, щоб кожний клієнт який відвідує нас був задоволений 
                        і залишився з нами. Ми прихильники чесних та прозорих відносин з клієнтами, тому Ви завжди можете перевірити 
                        та поцікавитися на якому етапі ремонту знаходиться Ваш атомобіль.
                        Якщо ви обрали нас, Ви можете не перейматись, Ваше авто в надійних руках.
                    </span>
                    <a 
                        className="about__content-descr-btn"
                        href={reviewsURL}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Відгуки про нас
                    </a>
                </div>

                <div className="about__content-image">
                    <img src={about} alt="about" />
                </div>

            </div>

            <div className="about__advantage">
                <Advantage/>
            </div>
        </section>
    )
}
