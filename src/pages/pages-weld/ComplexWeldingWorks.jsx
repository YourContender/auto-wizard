import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const ComplexWeldingWorks = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Комплексні зварювальні роботи" position="Зварювання" secondPosition="Комплексне зварювання" path="/zvaruvannya"/>
            <SelectedService title="Комплексні зварювальні роботи"/>
            <Footer/>
        </div>
    )
}
