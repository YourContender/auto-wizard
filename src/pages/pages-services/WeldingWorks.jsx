import React from 'react';
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const WeldingWorks = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Зварювальні роботи" position="Ремонт" secondPosition="Зварювальні роботи" path="/repair"/>
            <SelectedService title="Зварювальні роботи"/>
            <Footer/>
        </div>
    )
}
