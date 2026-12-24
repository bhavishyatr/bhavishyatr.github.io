import { cpSync, rmSync } from "node:fs";
// Only this dedicated directory contains generated bundles.
rmSync("assets", { recursive: true, force: true });
cpSync("dist/assets", "assets", { recursive: true });
for (const path of ["index.html", "projects/index.html"])
  cpSync("dist/" + path, path);
