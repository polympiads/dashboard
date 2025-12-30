import SignIn from './Login';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../modules/auth/ProtectedRoute';
import { AuthProvider } from '../modules/auth/AuthContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={
            <ProtectedRoute>
              <Routes>
                <Route path="/" element={ <div>Root</div> } />
                <Route path="/p1" element={ <div>Path 1</div> } />
                <Route path="/p2" element={ <div>Path 2</div> } />
              </Routes>
            </ProtectedRoute>
          } />
          <Route path="/login" element={<SignIn/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;