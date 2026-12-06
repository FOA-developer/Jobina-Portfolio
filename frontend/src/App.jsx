import Home from './pages/Home';
import {Routes, Route} from 'react-router-dom';
import Youth from './pages/YouthDigi...';
import Grit from './pages/Grit'
import Jobberman from './pages/Jobber'
import Girl from './pages/Girl'
import Jci from './pages/Jci';
import Royal from './pages/Royal'  
import Blind from './pages/Blind';
import Pathway from './pages/Pathway';
import ScrollToTop from './components/others/ScrollToTop';
import Edo from './pages/Edo';
import Seg from './pages/Seg';
import Ngcare from './pages/Ngcare';
import Iom from './pages/Iom';
import Idice from './pages/Idice';
import Omni from './pages/Omni';
import TechYouth from './pages/TechYouth';
import EstablishHer from './pages/EstabllishHer';
import EdoInnovate from './pages/EdoInnovate';
import AfricaSkill from './pages/AfricaSkill';


function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/youth" element={<Youth />} />
        <Route path="/edo-innovates" element={<EdoInnovate />} />
        <Route path="/omniverse_africa_summit" element={<Omni />} />
        <Route path="/jobberman" element={<Jobberman />} />
        <Route path="/gritin_ai_conference" element={<Grit />} />
        <Route path="/girllead" element={<Girl />} />
        <Route path="/jcin-uniben" element={<Jci />} />
        <Route path="/royaliwere" element={<Royal />} />
        <Route path="/tech_inclusion_for_the_blind" element={<Blind />} />
        <Route path="/pathway_to_the_economy" element={<Pathway />} />
        <Route path="/edobessto" element={<Edo />} />
        <Route path="/se4g" element={<Seg />} />
        <Route path="/ng_cares" element={<Ngcare />} />
        <Route path="/idice" element={<Idice />} />
        <Route path="/africadigitalskills" element={<AfricaSkill />} />
        <Route path="/establishher" element={<EstablishHer />} />
        <Route path="/tech4youth" element={<TechYouth />} />
        <Route path="/international_organization_for_migration" element={<Iom />} />
      </Routes> 
    </>
  );
}

export default App;
