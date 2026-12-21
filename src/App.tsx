import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './app/AppShell';
import { BoardPage } from './features/board/BoardPage';
import { BriefCheckPage } from './features/brief/BriefCheckPage';
import { BriefContextPage } from './features/brief/BriefContextPage';
import { BriefFinalPage } from './features/brief/BriefFinalPage';
import { BriefNewPage, BriefSetupEditPage } from './features/brief/BriefNewPage';
import { BriefPage } from './features/brief/BriefPage';
import { BriefSheetPage } from './features/brief/BriefSheetPage';
import { HomePage } from './features/home/HomePage';
import { InsightPage } from './features/insight/InsightPage';
import { ProfilePage } from './features/profile/ProfilePage';
import { ProjectPage } from './features/studio/ProjectPage';
import { StudioPage } from './features/studio/StudioPage';

// The static design screens, kept for reference at /design.
const DesignCatalog = lazy(() => import('./prototype/app/Catalog').then((m) => ({ default: m.Catalog })));
const DesignViewer = lazy(() =>
  import('./prototype/app/ScreenViewer').then((m) => ({ default: m.ScreenViewer })),
);

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="studio" element={<StudioPage />} />
        <Route path="studio/inbox" element={<BoardPage inbox />} />
        <Route path="studio/:projectId" element={<ProjectPage />} />
        <Route path="studio/:projectId/board/:boardId" element={<BoardPage />} />
        <Route path="brief/new" element={<BriefNewPage />} />
        <Route path="brief/:briefId" element={<BriefPage />} />
        <Route path="brief/:briefId/setup" element={<BriefSetupEditPage />} />
        <Route path="brief/:briefId/context" element={<BriefContextPage />} />
        <Route path="brief/:briefId/check" element={<BriefCheckPage />} />
        <Route path="brief/:briefId/final" element={<BriefFinalPage />} />
        <Route path="brief/:briefId/summary" element={<BriefFinalPage />} />
        <Route path="brief/:briefId/sheet" element={<BriefSheetPage />} />
        <Route path="insight" element={<InsightPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      <Route
        path="design"
        element={
          <Suspense fallback={null}>
            <DesignCatalog />
          </Suspense>
        }
      />
      <Route
        path="design/s/:id"
        element={
          <Suspense fallback={null}>
            <DesignViewer />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
