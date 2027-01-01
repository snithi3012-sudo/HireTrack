import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import Internships from './pages/Internships';
import Candidates from './pages/Candidates';
import Applications from './pages/Applications';
import Interviews from './pages/Interviews';
import Companies from './pages/Companies';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
export default function App(){return <Layout><Routes><Route path="/" element={<Dashboard/>}/><Route path="/jobs" element={<Jobs/>}/><Route path="/internships" element={<Internships/>}/><Route path="/candidates" element={<Candidates/>}/><Route path="/applications" element={<Applications/>}/><Route path="/interviews" element={<Interviews/>}/><Route path="/companies" element={<Companies/>}/><Route path="/analytics" element={<Analytics/>}/><Route path="/settings" element={<Settings/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></Layout>}
