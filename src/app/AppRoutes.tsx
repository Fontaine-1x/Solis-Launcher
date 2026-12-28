import { Navigate, Route, Routes } from "react-router";
import HomePage from "@/pages/home/HomePage";
import LeaderboardPage from "@/pages/LeaderboardPage";
import LibraryPage from "@/pages/library/LibraryPage";
import NewsPage from "@/pages/NewsPage";
import SettingsPage from "@/pages/settings/SettingsPage";
import ShopPage from "@/pages/ShopPage";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/library" element={<LibraryPage />} />
    <Route path="/shop" element={<ShopPage />} />
    <Route path="/leaderboard" element={<LeaderboardPage />} />
    <Route path="/news/:id" element={<NewsPage />} />
    <Route path="/settings" element={<SettingsPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
