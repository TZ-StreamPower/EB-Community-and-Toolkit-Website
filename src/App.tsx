import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Community from './pages/Community';
import PostDetail from './pages/PostDetail';
import CreatePost from './pages/CreatePost';
import CoCreate from './pages/CoCreate';
import Workspace from './pages/Workspace';
import ToolkitLibrary from './pages/ToolkitLibrary';
import ToolkitDetail from './pages/ToolkitDetail';
import ToolkitManage from './pages/ToolkitManage';
import ResourceHub from './pages/ResourceHub';
import Showcase from './pages/Showcase';
import NotFound from './pages/NotFound';

// HashRouter so the static build works on any host without rewrite rules.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="community" element={<Community />} />
          <Route path="community/new" element={<CreatePost />} />
          <Route path="community/:id" element={<PostDetail />} />
          <Route path="co-create" element={<CoCreate />} />
          <Route path="co-create/projects/:id" element={<Workspace />} />
          <Route path="toolkit" element={<ToolkitLibrary />} />
          <Route path="toolkit/:id" element={<ToolkitDetail />} />
          <Route path="toolkit/:id/manage" element={<ToolkitManage />} />
          <Route path="resources" element={<ResourceHub />} />
          <Route path="showcase" element={<Showcase />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
