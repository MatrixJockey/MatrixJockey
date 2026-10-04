import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Story from './pages/Story.jsx'
import Goods from './pages/Goods.jsx'
import Gallery from './pages/Gallery.jsx'
import Happenings from './pages/Happenings.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="story" element={<Story />} />
        <Route path="goods" element={<Goods />} />
        <Route path="wall" element={<Gallery />} />
        <Route path="happenings" element={<Happenings />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
