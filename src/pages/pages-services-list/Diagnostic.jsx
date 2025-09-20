import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { ListServices } from '../../components/list-services/ListServices'
import { blockTextForWeld, configService } from '../../data'
import { Navigation } from '../../components/navigation/Navigation'
import { TextServicesPages } from '../../components/text-for-services-pages/TextServicesPages'

export const Diagnostic = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Діагностика" position="Діагностика"/>
            <TextServicesPages list={blockTextForWeld} currentType="diagnostics" place="top"/>
            <ListServices list={configService} types="diagnostics" place="bottom"/>        
            <Footer/>
        </div>
    )
}
