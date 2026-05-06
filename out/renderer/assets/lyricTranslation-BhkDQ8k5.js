const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./opencc-B3VECwTT.js","./index-mb1Yx6Tr.js"])))=>i.map(i=>d[i]);
import { I as useSettingsStore, _ as __vitePreload } from "./index-mb1Yx6Tr.js";
async function translateLyrics(lines) {
  if (!lines || lines.length === 0) return lines || [];
  const settingsStore = useSettingsStore();
  const engine = settingsStore.setData?.lyricTranslationEngine || "none";
  switch (engine) {
    case "opencc": {
      const mod = await __vitePreload(() => import("./opencc-B3VECwTT.js"), true ? __vite__mapDeps([0,1]) : void 0, import.meta.url);
      const engineMod = await mod.ensureOpenccConverter();
      return engineMod.translateLines(lines);
    }
    default: {
      return lines.map((l) => ({ ...l, trText: l.trText || "" }));
    }
  }
}
const lyricTranslation = {
  translateLyrics
};
export {
  lyricTranslation as default,
  translateLyrics
};
