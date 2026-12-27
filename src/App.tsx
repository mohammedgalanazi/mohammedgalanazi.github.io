import { BrowserRouter, Route, Routes } from 'react-router';
import { Shell } from './components/Shell';
import { Home } from './pages/Home';
import { ProjectPage } from './pages/ProjectPage';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<Home />} />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
