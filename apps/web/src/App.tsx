import { BrowserRouter, Route, Routes } from "react-router"

import { AppLayout } from "@/layouts/app-layout"
import { HomePage } from "@/pages/home"
import { NotFoundPage } from "@/pages/not-found"
import { TOOLS } from "@/tools/registry"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          {TOOLS.map(({ path, component: ToolPage }) => (
            <Route key={path} path={path} element={<ToolPage />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
