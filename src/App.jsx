import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Location from './pages/Location';
import Problems from './pages/Problems';
import Sponsors from './pages/Sponsors';
import TemplateRoute from './pages/TemplatePage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/problems" element={<Problems />} />
        <Route path="/sponsors" element={<Sponsors />} />
        <Route path="/location" element={<Location />} />
        <Route path="/:id" element={<TemplateRoute />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  );
}
