import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { ToolsIndex } from './pages/ToolsIndex'
import { SvgEditor } from './pages/SvgEditor'
import { PixelEditor } from './pages/PixelEditor'
import { SfxLibrary } from './pages/SfxLibrary'
import { Daw } from './pages/Daw'
import { BlenderExport } from './pages/BlenderExport'
import { UnityWireframe } from './pages/UnityWireframe'
import { VrmExport } from './pages/VrmExport'
import { Models } from './pages/Models'
import { PromptPack } from './pages/PromptPack'
import { ZhSkills } from './pages/ZhSkills'
import { PaletteTool, QrTool } from './pages/SimpleTools'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tools" element={<ToolsIndex />} />
          <Route path="models" element={<Models />} />
          <Route path="prompts" element={<PromptPack />} />
          <Route path="skills" element={<ZhSkills />} />
          <Route path="svg" element={<SvgEditor />} />
          <Route path="pixel" element={<PixelEditor />} />
          <Route path="sfx" element={<SfxLibrary />} />
          <Route path="daw" element={<Daw />} />
          <Route path="export/blender" element={<BlenderExport />} />
          <Route path="export/vrm" element={<VrmExport />} />
          <Route path="unity" element={<UnityWireframe />} />
          <Route path="tools/palette" element={<PaletteTool />} />
          <Route path="tools/qr" element={<QrTool />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
