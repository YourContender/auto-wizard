import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const ReplaceWing = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Заміна крила" position="Кузовні роботи" secondPosition="Заміна крила" path="/kuzovna-robota"/>
            <SelectedService title="Заміна крила"/>
            <Footer/>
        </div>
    )
}
