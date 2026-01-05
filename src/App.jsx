import { BrowserRouter, Routes, Route } from "react-router-dom";
import CountryDetailes from "./pages/CountryDetailes";
import CountryList from "./pages/CountryList";
import "./App.css";
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes >
          
            <Route path="/" element={<CountryList />}></Route>
            <Route path="/country/:name" element={<CountryDetailes />}></Route>
      
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App