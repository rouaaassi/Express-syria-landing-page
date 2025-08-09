import { Routes, Route } from 'react-router-dom';
import Home from '../src/pages/home';
import AboutSection from '../src/pages/about';


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/about' element={<AboutSection />} />
    </Routes>
  )
}
export default AppRoutes;