import {Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home.jsx';
import { Prices } from './pages/Prices.jsx';
import { Services } from './pages/Services.jsx';
import { About } from './pages/About.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { ScrollToTop } from './helpers/ScrollToTop.jsx';
import './App.css';
import { useEffect, useState } from 'react';
import { BrakeSystem } from './pages/pages-services/BrakeSystem.jsx';
import { RepairKPP } from './pages/pages-services/RepairKPP.jsx';
import { CoolingSystem } from './pages/pages-services/CoolingSystem.jsx';
import { RepairMotor } from './pages/pages-services/RepairMotor.jsx';
import { FuelSystem } from './pages/pages-services/FuelSystem.jsx';
import { ClutchPage } from './pages/pages-services/ClutchPage.jsx';
import { SteeringPage } from './pages/pages-services/SteeringPage.jsx';
import { PendantPage } from './pages/pages-services/PendantPage.jsx';
import { Repair } from './pages/pages-services-list/Repair.jsx';
import { Tech } from './pages/pages-services-list/Tech.jsx';
import { Diagnostic } from './pages/pages-services-list/Diagnostic.jsx';
import { Sale } from './pages/pages-services-list/Sale.jsx';
import { ExhaustSystem } from './pages/pages-services/ExhaustSystem.jsx';
import { CompucterDiagnostic } from './pages/pages-diagnostics/CompucterDiagnostic.jsx';
import { ChassisDiagnostic } from './pages/pages-diagnostics/ChassisDiagnostic.jsx';
import { TransmissionDiagnostic } from './pages/pages-diagnostics/TransmissionDiagnostic.jsx';
import { BeforePurchaseDiagnostic } from './pages/pages-diagnostics/BeforePurchaseDiagnostic.jsx';
import { WeldingWorks } from './pages/pages-services/WeldingWorks.jsx';
import { Weld } from './pages/pages-services-list/Weld.jsx';
import { ComplexWeldingWorks } from './pages/pages-weld/ComplexWeldingWorks.jsx';
import { ReplaceThreshold } from './pages/pages-weld/ReplaceThreshold.jsx';
import { ReplaceWing } from './pages/pages-weld/ReplaceWing.jsx';
import { ReplaceRoof } from './pages/pages-weld/ReplaceRoof.jsx';
import { ReplaceQuarter } from './pages/pages-weld/ReplaceQuarter.jsx';
import { ReplaceBackPanel } from './pages/pages-weld/ReplaceBackPanel.jsx';
import { WeldingSpars } from './pages/pages-weld/WeldingSpars.jsx';
import { WeldindBottom } from './pages/pages-weld/WeldindBottom.jsx';
import { WeldingMuffler } from './pages/pages-weld/WeldingMuffler.jsx';
import { PreparationBody } from './pages/pages-weld/PreparationBody.jsx';
import { WeldingFrame } from './pages/pages-weld/WeldingFrame.jsx';
import { WeldingUndercarriage } from './pages/pages-weld/WeldingUndercarriage.jsx';
import { NotFound } from './pages/NotFound.jsx';
import { GlassReplace } from './pages/pages-services/GlassReplace.jsx';
import { OvenWashing } from './pages/pages-services/OvenWashing.jsx';
import { CleaningTheIntake } from './pages/pages-services/CleaningTheIntake.jsx';
import { Anticor } from './pages/pages-weld/Anticor.jsx';

export function App() {   
    const [currentServiceFromList, setCurrentServiceFormList] = useState([]);
    
    return (
        <>
            <ScrollToTop /> 
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} /> 
                <Route path="/contact" element={<ContactPage />} /> 
                <Route path="/price" element={<Prices />} /> 
                <Route path="/service" element={<Services setCurrService={setCurrentServiceFormList}/>} /> 
                <Route path="/repair" element={<Repair/>}/>
                <Route path="/kuzovna-robota" element={<Weld/>}/>
                <Route path="/tehobslugovuvannya" element={<Tech/>}/>
                <Route path="/diagnostica" element={<Diagnostic/>}/>
                <Route path="/sale" element={<Sale/>}/>
                <Route path="*" element={<NotFound/>}/>

                <Route path="/repair/halmivna-sistema" element={<BrakeSystem />} /> 
                <Route path="/repair/kpp" element={<RepairKPP />} /> 
                <Route path="/repair/sistema-oholodzhennya" element={<CoolingSystem />} /> 
                <Route path="/repair/dvigun" element={<RepairMotor />} /> 
                <Route path="/repair/palivna-sistema" element={<FuelSystem />} /> 
                <Route path="/repair/zamina-skla" element={<GlassReplace />} /> 
                <Route path="/repair/promivka" element={<OvenWashing />} /> 
                <Route path="/repair/chystka-vpysku" element={<CleaningTheIntake />} /> 
                <Route path="/repair/sczeplennya" element={<ClutchPage />} /> 
                <Route path="/repair/ruleve-keruvannya" element={<SteeringPage />} /> 
                <Route path="/repair/pidviska" element={<PendantPage />} /> 
                <Route path="/repair/remont-vyhlopnoj-sistemy" element={<ExhaustSystem />} /> 
                <Route path="/repair/zvaruvalna-robota" element={<WeldingWorks />} /> 

                <Route path="/diagnostica/computerna-diagnostica" element={<CompucterDiagnostic />} /> 
                <Route path="/diagnostica/diagnostica-hodovoi" element={<ChassisDiagnostic />} /> 
                <Route path="/diagnostica/diagnostica-kpp" element={<TransmissionDiagnostic />} /> 
                <Route path="/diagnostica/diagnostica-pered-pokupkoi" element={<BeforePurchaseDiagnostic />} />

                <Route path="/kuzovna-robota/kompleksni" element={<ComplexWeldingWorks />} />
                <Route path="/kuzovna-robota/porig" element={<ReplaceThreshold />} />
                <Route path="/kuzovna-robota/arka-kryla" element={<ReplaceWing />} />
                <Route path="/kuzovna-robota/dakh" element={<ReplaceRoof />} />
                <Route path="/kuzovna-robota/chvert" element={<ReplaceQuarter />} />
                <Route path="/kuzovna-robota/panel" element={<ReplaceBackPanel />} />
                <Route path="/kuzovna-robota/lonzheron" element={<WeldingSpars />} />
                <Route path="/kuzovna-robota/dnyshche" element={<WeldindBottom />} />
                <Route path="/kuzovna-robota/hlushnyk" element={<WeldingMuffler />} />
                <Route path="/kuzovna-robota/ryhtuvalni" element={<PreparationBody />} />
                <Route path="/kuzovna-robota/frame" element={<WeldingFrame />} />
                <Route path="/kuzovna-robota/hodova" element={<WeldingUndercarriage />} />
                <Route path="/kuzovna-robota/anticor" element={<Anticor />} /> 
            </Routes>
        </>
    )
}
