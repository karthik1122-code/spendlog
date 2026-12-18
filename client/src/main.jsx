import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Dashboard from './pages/Dashboard.jsx';
import './style.css';

createRoot(document.getElementById('root')).render(import.meta.env.MODE === 'sample'
  ? <Dashboard user={{email:'Demo',sample:true,budget:6000}} onLogout={() => location.reload()} />
  : <App />);
