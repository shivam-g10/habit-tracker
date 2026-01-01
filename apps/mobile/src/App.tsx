import { Routes, Route } from 'react-router-dom';
import { RoutePath } from './enums/routes.enum.js';

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path={RoutePath.HOME} element={<div>Mobile Home</div>} />
        <Route path={RoutePath.LOGIN} element={<div>Mobile Login</div>} />
        <Route path={RoutePath.DASHBOARD} element={<div>Mobile Dashboard</div>} />
      </Routes>
    </div>
  );
}

export default App;

