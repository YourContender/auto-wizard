import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const PreparationBody = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Рихтування кузова" position="Кузовні роботи" secondPosition="Рихтування кузова" path="/kuzovna-robota"/>
            <SelectedService title="Рихтування кузовних елементів"/>
            <Footer/>
        </div>
    )
}
