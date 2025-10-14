import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const WeldingFrame = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Зварювання рами" position="Кузовні роботи" secondPosition="Зварювання рами" path="/kuzovna-robota"/>
            <SelectedService title="Зварювання рами / підсилювачів"/>
            <Footer/>
        </div>
    )
}
