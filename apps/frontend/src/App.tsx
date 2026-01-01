import { Routes, Route } from 'react-router-dom';
import { RoutePath } from './enums/routes.enum.js';

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path={RoutePath.HOME} element={<div>Home</div>} />
        <Route path={RoutePath.LOGIN} element={<div>Login</div>} />
        <Route path={RoutePath.DASHBOARD} element={<div>Dashboard</div>} />
      </Routes>
    </div>
  );
}

export default App;

