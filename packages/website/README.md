# IES browser workbench

<p align="center">
  <a href="https://ies-tools.ben3d.ca/coverage/"><img src="https://ies-tools.ben3d.ca/coverage/packages/website.svg" alt="coverage"></a>
  <a href="https://github.com/bhouston/ies-tools/actions/workflows/verify.yml"><img src="https://raw.githubusercontent.com/bhouston/ies-tools/verifyscript-badges/verified.svg" title="Repository verification coverage" alt="VerifyScript verified coverage"></a>
</p>

Run `pnpm dev` from the repository root. Open a local `.ies` file to inspect its measured photometric pattern on the black floor/wall scene and switch among complete opposed-plane polar cuts, multi-plane Cartesian overlays, filled/wireframe intensity topology, and physical isolux maps. Controls choose the sampled axis and plane, topology orientation/projection, isolux mounting height/aim/azimuth/extent/contours, and display exposure. Files are processed locally; there is no upload or login.

Vite bundles React 19 with `babel-plugin-react-compiler` enabled through `@vitejs/plugin-react`. Shared rendering lives in `@ies-tools/viewer`; shared parsing lives in `@ies-tools/core`.
