import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const Anticor = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Антикорозійна обробка" position="Ремонт" secondPosition="Антикорозійна обробка" path="/repair"/>
            <SelectedService title="Антикорозійна обробка"/>
            <Footer/>
        </div>
    )
}
