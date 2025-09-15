import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const PreparationBody = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Рихтування кузова" position="Зварювання" secondPosition="Рихтування кузова" path="/zvaruvannya"/>
            <SelectedService title="Рихтування кузовних елементів"/>
            <Footer/>
        </div>
    )
}
