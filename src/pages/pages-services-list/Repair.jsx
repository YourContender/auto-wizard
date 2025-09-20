import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { ListServices } from '../../components/list-services/ListServices'
import { blockTextForWeld, configService } from '../../data'
import { Navigation } from '../../components/navigation/Navigation'
import { TextServicesPages } from '../../components/text-for-services-pages/TextServicesPages'

export const Repair = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Послуги з ремонту" position="Ремонт"/>
            <TextServicesPages list={blockTextForWeld} currentType="repair" place="top"/>
            <ListServices list={configService} types="repair" place="bottom"/>
            <Footer/>
        </div>
    )
}
