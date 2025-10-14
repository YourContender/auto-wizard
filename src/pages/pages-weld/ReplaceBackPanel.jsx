import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const ReplaceBackPanel = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Заміна задньої панелі" position="Кузовні роботи" secondPosition="Заміна задньої панелі" path="/kuzovna-robota"/>
            <SelectedService title="Заміна задньої панелі"/>
            <Footer/>
        </div>
    )
}
