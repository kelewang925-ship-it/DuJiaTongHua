import { createBrowserRouter } from "react-router";
import MainLayout from "./pages/MainLayout";
import Home from "./pages/Home";
import CoupleSpace from "./pages/CoupleSpace";
import AIStudio from "./pages/AIStudio";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import InviteCouple from "./pages/InviteCouple";
import DiaryEditor from "./pages/DiaryEditor";
import DiaryDetail from "./pages/DiaryDetail";
import PhotoUpload from "./pages/PhotoUpload";
import PhotoAlbum from "./pages/PhotoAlbum";
import TimeCapsule from "./pages/TimeCapsule";
import AIComicGenerator from "./pages/AIComicGenerator";
import AIVideoGenerator from "./pages/AIVideoGenerator";
import GeneratingProgress from "./pages/GeneratingProgress";
import AnniversaryList from "./pages/AnniversaryList";
import AnniversaryEditor from "./pages/AnniversaryEditor";
import PDFExport from "./pages/PDFExport";
import DataBackup from "./pages/DataBackup";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/invite",
    Component: InviteCouple,
  },
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "couple-space", Component: CoupleSpace },
      { path: "ai-studio", Component: AIStudio },
      { path: "profile", Component: Profile },
    ],
  },
  {
    path: "/diary/new",
    Component: DiaryEditor,
  },
  {
    path: "/diary/:id/edit",
    Component: DiaryEditor,
  },
  {
    path: "/diary/:id",
    Component: DiaryDetail,
  },
  {
    path: "/photo/upload",
    Component: PhotoUpload,
  },
  {
    path: "/photo/album",
    Component: PhotoAlbum,
  },
  {
    path: "/time-capsule",
    Component: TimeCapsule,
  },
  {
    path: "/ai/comic",
    Component: AIComicGenerator,
  },
  {
    path: "/ai/video",
    Component: AIVideoGenerator,
  },
  {
    path: "/ai/generating",
    Component: GeneratingProgress,
  },
  {
    path: "/anniversary",
    Component: AnniversaryList,
  },
  {
    path: "/anniversary/new",
    Component: AnniversaryEditor,
  },
  {
    path: "/anniversary/:id/edit",
    Component: AnniversaryEditor,
  },
  {
    path: "/export/pdf",
    Component: PDFExport,
  },
  {
    path: "/data/backup",
    Component: DataBackup,
  },
  {
    path: "/settings",
    Component: Settings,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);

