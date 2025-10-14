import React from 'react';
import diagnostika from "../../images/sale/diagnostika.webp";
import hovodka from "../../images/sale/hodovka.webp";
import volonter from "../../images/sale/volonter.webp";
import autumn from "../../images/sale/autumn.webp";
import "./Shares.scss";

export const Shares = () => {
    return (
        <section className="shares">
            <div className="shares__container">
                <div className="shares__container-list">                  
                    <div className="shares__container-list-item">
                        <div className="shares__container-list-item-text">
                            <h2 className="shares__container-list-item-text-title">
                                Акція на сто AutoWizard м. Дніпро
                            </h2>
                            <span className="shares__container-list-item-text-descr">
                                Проводимо <span className="bold">діагностику ходової</span> автомобіля та <span className="bold">комп’ютерну діагностику</span> за акційною ціною, 
                                всього <span className="bold">200 грн.</span> і Ви знаєте стан вашого авто. При виявленні проблем у ходовій ви можете 
                                замовити у нас запчастини та провести ремонт у професійних майстрів!
                            </span>
                        </div>
                        <div className="shares__container-list-item-img">
                            <img src={autumn} alt="image" />
                        </div>
                    </div>

                    <div className="shares__container-list-item reverse">
                        <div className="shares__container-list-item-img">
                            <img src={hovodka} alt="image" />
                        </div>
                        <div className="shares__container-list-item-text">
                            <h2 className="shares__container-list-item-text-title">
                                Безкоштовна діагностика підвіски при ТО у Дніпрі
                            </h2>
                            <span className="shares__container-list-item-text-descr">
                                Скористайся вигідною пропозицією вже сьогодні! Під час ТО ми проведемо повну перевірку ходової частини, 
                                амортизаторів, рульових тяг і шарових опор абсолютно безкоштовно. Перевір свій автомобіль повністю — 
                                ми допоможемо виявити приховані проблеми до того, як вони перетворяться на дорогий ремонт.
                                AutoWizard — це турбота про безпеку, комфорт і довговічність твого авто.
                            </span>
                        </div>
                    </div>

                    <div className="shares__container-list-item">
                        <div className="shares__container-list-item-text">
                            <h2 className="shares__container-list-item-text-title">
                                Знижки військовим та волонтерам
                            </h2>
                            <span className="shares__container-list-item-text-descr">
                                СТО AutoWizard щиро вдячне всім, хто захищає Україну та допомагає іншим. Ми підтримуємо наших 
                                героїв і надаємо знижки на ремонт, діагностику та технічне обслуговування автомобілів для 
                                військовослужбовців і волонтерів. Це наш спосіб подякувати за вашу відвагу, працю та самовідданість. 
                                Ми дбаємо, щоб ваш транспорт завжди був у справному стані та готовий до будь-яких поїздок.
                            </span>
                        </div>
                        <div className="shares__container-list-item-img" loading="lazy">
                            <img src={volonter} alt="image" />
                        </div>
                    </div>

                    <div className="shares__container-list-item reverse">
                        <div className="shares__container-list-item-img">
                            <img src={diagnostika} alt="image" />
                        </div>
                        <div className="shares__container-list-item-text">
                            <h2 className="shares__container-list-item-text-title">
                                Безкоштовна комп'ютерна діагностика
                            </h2>
                            <span className="shares__container-list-item-text-descr">
                                Головним пріоритетом в нашій роботі є своєчасність виявлення проблем, до того, як вони 
                                стануть критичними для Вашого авто. Тому, окрім усунення усіх проблем з Вашим авто, 
                                через які Ви звернулися до нас, ми додатково та безкоштовно проведемо комп'ютерну 
                                діагностику та надамо детальний звіт. Наша команда цінує клієнтів та їх безпеку на дорозі.
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
