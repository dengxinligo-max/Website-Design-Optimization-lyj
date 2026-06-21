import { BrowserRouter, Routes, Route } from "react-router";
import { HomePage } from "./pages/HomePage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { AILabPage } from "./pages/AILabPage";
import { AILabArticlePage } from "./pages/AILabArticlePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/case/:id" element={<CaseStudyPage />} />
        <Route path="/ai-lab" element={<AILabPage />} />
        <Route path="/ai-lab/:slug" element={<AILabArticlePage />} />
      </Routes>
    </BrowserRouter>
  );
}
