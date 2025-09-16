import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const ReplaceBackPanel = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Заміна задньої панелі" position="Зварювання" secondPosition="Заміна задньої панелі" path="/zvaruvannya"/>
            <SelectedService title="Заміна задньої панелі"/>
            <Footer/>
        </div>
    )
}
