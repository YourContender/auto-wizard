import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const OvenWashing = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Промивка пічки та системи охолодження" position="Ремонт" secondPosition="Промивка пічки та системи охолодження" path="/repair"/>
            <SelectedService title="Промивка пічки та системи охолодження"/>
            <Footer/>
        </div>
    )
}
