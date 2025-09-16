import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const WeldingSpars = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Зварювання лонжеронів" position="Зварювання" secondPosition="Зварювання лонжеронів" path="/zvaruvannya"/>
            <SelectedService title="Зварювання лонжеронів"/>
            <Footer/>
        </div>
    )
}
