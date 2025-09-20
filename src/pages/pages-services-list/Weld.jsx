import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { ListServices } from '../../components/list-services/ListServices'
import { configService } from '../../data'
import { blockTextForWeld } from '../../data'
import { Navigation } from '../../components/navigation/Navigation'
import { TextServicesPages } from '../../components/text-for-services-pages/TextServicesPages'

export const Weld = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Послуги з зварювання" position="Зварювання"/>
            <TextServicesPages list={blockTextForWeld} currentType="weld" place="top"/>
            <ListServices list={configService} types="weld" place="bottom"/>
            <Footer/>
        </div>
    )
}
