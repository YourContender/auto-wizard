import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const GlassReplace = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Заміна скла" position="Ремонт" secondPosition="Заміна скла" path="/repair"/>
            <SelectedService title="Заміна скла"/>
            <Footer/>
        </div>
    )
}
