import React from 'react'
import { Header } from '../../components/header/Header'
import { Footer } from '../../components/footer/Footer'
import { SelectedService } from '../../components/selected-service/SelectedService'
import { Navigation } from '../../components/navigation/Navigation'

export const CleaningTheIntake = () => {
    return (
        <div>
            <Header/>
            <Navigation title="Чистка впуску, впускного колектора піскоструєм" position="Ремонт" secondPosition="Чистка впуску, впускного колектора піскоструєм" path="/repair"/>
            <SelectedService title="Чистка впуску, впускного колектора піскоструєм"/>
            <Footer/>
        </div>
    )
}
