import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const ReplaceQuarter = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Заміна чверті" position="Зварювання" secondPosition="Заміна чверті" path="/zvaruvannya"/>
            <SelectedService title="Заміна чверті кузова"/>
            <Footer/>
        </div>
    )
}
