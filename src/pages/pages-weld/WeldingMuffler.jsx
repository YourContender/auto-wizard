import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const WeldingMuffler = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Зварювання глушника" position="Кузовні роботи" secondPosition="Зварювання глушника" path="/kuzovna-robota"/>
            <SelectedService title="Зварювання глушника"/>
            <Footer/>
        </div>
    )
}
