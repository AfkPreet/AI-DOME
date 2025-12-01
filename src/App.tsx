import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './routes/Dashboard';
import Members from './routes/Members';
import Meetings from './routes/Meetings';
import Collab from './routes/Collab';
import Documents from './routes/Documents';
import Trends from './routes/Trends';
import Toolkit from './routes/Toolkit';
import Impact from './routes/Impact';

const App = () => {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/members" element={<Members />} />
        <Route path="/meetings" element={<Meetings />} />
        <Route path="/collab" element={<Collab />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/trends" element={<Trends />} />
        <Route path="/toolkit" element={<Toolkit />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppLayout>
  );
};

export default App;
