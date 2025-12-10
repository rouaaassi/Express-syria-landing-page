import { Routes, Route } from 'react-router-dom';
import Home from '../src/pages/home';
import AboutSection from '../src/pages/about';
import AboutProject from '../src/pages/more';


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/about' element={<AboutSection />} />
      <Route path='/more' element={<AboutProject />} />


    </Routes>
  )
}
export default AppRoutes;