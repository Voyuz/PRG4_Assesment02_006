import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import HeaderComponent from './components/templates/HeaderComponent'
import FooterComponent from './components/templates/FooterComponent'
import ListMahasiswa from './components/mahasiswa/ListMahasiswa'
import AddMahasiswa from './components/mahasiswa/AddMahasiswa'
import ListTransaksiSpp from './components/transaksiSpp/ListTransaksiSpp'
import AddTransaksiSpp from './components/transaksiSpp/AddTransaksiSpp'
import Homepage from './components/Homepage'

function App() {

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <HeaderComponent />
        <div className="flex-grow-1">
          <Routes>

            {/* DEFAULT ROUTE */}
            <Route path="/" element={<Homepage />} />

            <Route path="/homepage" element={<Homepage />} />
            <Route path="/add-mahasiswa" element={<AddMahasiswa />} />
            <Route path="/master-mahasiswa" element={<ListMahasiswa />} />

            <Route path="/add-transaksi-spp" element={<AddTransaksiSpp />} />
            <Route path="/transaksi-spp" element={<ListTransaksiSpp />} />
          </Routes>
        </div>
        <FooterComponent /> 
      </div>
    </Router>
  )
}

export default App
