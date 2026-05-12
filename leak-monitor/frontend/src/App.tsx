import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { MyEmails } from './pages/MyEmails';
import { Login } from './pages/Login';

// Prosta symulacja autoryzacji (później zastąpimy to stanem z Zustand/API)
const isAuthenticated = true; 

function App() {
  return (
    <Router>
      <Routes>
        {/* Publiczna trasa - Logowanie */}
        <Route path="/login" element={<Login />} />

        {/* Chronione trasy - owinięte w Layout z Sidebarem */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Layout>
                <Dashboard />
              </Layout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/emails"
          element={
            isAuthenticated ? (
              <Layout>
                <MyEmails />
              </Layout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Widoki tymczasowe (placeholder), dopóki nie stworzymy dedykowanych stron */}
        <Route
          path="/breaches"
          element={
            <Layout>
              <div className="text-white p-8">
                <h1 className="text-2xl font-bold">Baza Wycieków</h1>
                <p className="text-slate-400 mt-4">Tu pojawi się lista wszystkich incydentów z bazy Elasticsearch.</p>
              </div>
            </Layout>
          }
        />

        <Route
          path="/history"
          element={
            <Layout>
              <div className="text-white p-8">
                <h1 className="text-2xl font-bold">Historia Logowań</h1>
                <p className="text-slate-400 mt-4">Rejestr prób dostępu do Twojego konta.</p>
              </div>
            </Layout>
          }
        />

        <Route
          path="/settings"
          element={
            <Layout>
              <div className="text-white p-8">
                <h1 className="text-2xl font-bold">Ustawienia</h1>
                <p className="text-slate-400 mt-4">Zarządzanie profilem i powiadomieniami.</p>
              </div>
            </Layout>
          }
        />

        {/* Przekierowanie dla nieznanych adresów */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
