
import { About } from './About.jsx'
import { Contacts } from './Contacts.jsx'
import { Delivery } from './Delivery.jsx'
import {Navigate, NavLink, Route, Routes} from "react-router";


function App() {
  return (
    <>
        <nav>
            <NavLink to="/" end>
                Home
            </NavLink>
            <NavLink to="/about" end>
                About
            </NavLink>
            <NavLink to="/contacts" end>
                Contacts
            </NavLink>
            <NavLink to="/delivery" end>
                Delivery
            </NavLink>
        </nav>
    <div>
        <Routes>
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="/about" element={<About />} />
            <Route index path="/" element={<About />} />
            <Route path="*" element={<Navigate to={"/"} replace />} />
        </Routes>

    </div>
    </>
  )
}

export default App
