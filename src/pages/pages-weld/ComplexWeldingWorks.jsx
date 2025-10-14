import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const ComplexWeldingWorks = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Комплексні зварювальні роботи" position="Кузовні роботи" secondPosition="Комплексне зварювання" path="/kuzovna-robota"/>
            <SelectedService title="Комплексні зварювальні роботи"/>
            <Footer/>
        </div>
    )
}
