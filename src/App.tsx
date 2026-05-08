import Footer from "./components/footer/Footer"
import Navbar from "./components/navbar/Navbar"
import Cadastro from "./pages/cadastro/Cadastro"
import Home from "./pages/home/Home"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./pages/login/Login"
import { AuthProvider } from "./contexts/AuthContext"

function App() {

  //como a AuthProvider tá envolvendo todo mundo, ele vai deixar o contexto disponível pra todo mundo
  return (
    <>
      <AuthProvider> 
        <BrowserRouter>
          <Navbar />
          <div className="min-h-[80vh]">
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/home" element={<Home />} />
              <Route path="/cadastro" element={<Cadastro />} />
            </Routes>
          </div>
          <Footer />
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App;
