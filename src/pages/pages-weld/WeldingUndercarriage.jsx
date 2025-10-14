import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const WeldingUndercarriage = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Зварювання ходової частини" position="Кузовні роботи" secondPosition="Зварювання ходової частини" path="/kuzovna-robota"/>
            <SelectedService title="Зварювання ходової частини"/>
            <Footer/>
        </div>
    )
}
