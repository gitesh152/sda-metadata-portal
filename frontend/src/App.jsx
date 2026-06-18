import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import DiscoveryPage from "./pages/DiscoveryPage";
import DatasetDetailPage from "./pages/DatasetDetailPage";
import RegisterPage from "./pages/RegisterPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DiscoveryPage />} />
        <Route path="/datasets/:id" element={<DatasetDetailPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
