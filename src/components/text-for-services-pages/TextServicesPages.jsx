import React from 'react';
import "./TextServicesPages.scss";

export const TextServicesPages = ({ list, currentType, place }) => {
    
    return (
        <>
            {
                list.map((item, index) => {
                    switch(item.types) {
                        case currentType :
                        return (
                            <div className="text_container" key={index}>
                                <div className="text_container-block">
                                    {
                                        place === "bottom" ? 
                                            <span className="text_container-block-descr-mobile">{item.descr}</span>
                                        : 
                                            <>
                                                <h2 className="text_container-block-title">{item.title}</h2>
                                                <span className="text_container-block-descr">{item.descr}</span>
                                            </>
                                    }
                                </div>
                            </div>
                        )
                        default:
                            return null
                    }
                })
            }
        </>
    )
}
