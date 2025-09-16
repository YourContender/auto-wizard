import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const ReplaceThreshold = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Заміна порога" position="Зварювання" secondPosition="Заміна порога" path="/zvaruvannya"/>
            <SelectedService title="Повна заміна порога"/>
            <Footer/>
        </div>
    )
}
