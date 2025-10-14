import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const ReplaceQuarter = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Заміна чверті" position="Кузовні роботи" secondPosition="Заміна чверті" path="/kuzovna-robota"/>
            <SelectedService title="Заміна чверті кузова"/>
            <Footer/>
        </div>
    )
}
