import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const ReplaceRoof = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Заміна даху" position="Зварювання" secondPosition="Заміна даху" path="/zvaruvannya"/>
            <SelectedService title="Заміна даху"/>
            <Footer/>
        </div>
    )
}
