import { useRef, useState } from 'react';
import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom';
import AddPersonPage from './pages/AddPersonPage';
import PeoplePage from './pages/PeoplePage';
import PeopleIcon from './components/PeopleIcon';
import './App.css';

export default function App() {
  const [people, setPeople] = useState([]);
  const nextId = useRef(1);

  function addPerson(person) {
    const entry = { ...person, id: nextId.current++ };
    setPeople(current => [...current, entry]);
  }

  function deletePerson(id) {
    setPeople(current => current.filter(person => person.id !== id));
  }

  return (
    <BrowserRouter>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand-mark"><PeopleIcon /></div>
          <span className="brand-name">People Desk</span>
          <nav aria-label="Main navigation">
            <NavLink to="/people">People list</NavLink>
            <NavLink to="/add">Add person</NavLink>
          </nav>
        </div>
      </header>
      <main className="workspace">
        <Routes>
          <Route path="/" element={<Navigate to="/people" replace />} />
          <Route path="/add" element={<AddPersonPage onAdd={addPerson} />} />
          <Route path="/people" element={<PeoplePage people={people} onDelete={deletePerson} onClear={() => setPeople([])} />} />
          <Route path="*" element={<Navigate to="/people" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
