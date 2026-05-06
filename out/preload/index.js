"use strict";
const preload = require("@electron-toolkit/preload");
const electron = require("electron");
const api = {
  minimize: () => electron.ipcRenderer.send("minimize-window"),
  maximize: () => electron.ipcRenderer.send("maximize-window"),
  close: () => electron.ipcRenderer.send("close-window"),
  quitApp: () => electron.ipcRenderer.send("quit-app"),
  dragStart: (data) => electron.ipcRenderer.send("drag-start", data),
  miniTray: () => electron.ipcRenderer.send("mini-tray"),
  miniWindow: () => electron.ipcRenderer.send("mini-window"),
  restore: () => electron.ipcRenderer.send("restore-window"),
  restart: () => electron.ipcRenderer.send("restart"),
  resizeWindow: (width, height) => electron.ipcRenderer.send("resize-window", width, height),
  resizeMiniWindow: (showPlaylist) => electron.ipcRenderer.send("resize-mini-window", showPlaylist),
  openLyric: () => electron.ipcRenderer.send("open-lyric"),
  sendLyric: (data) => electron.ipcRenderer.send("send-lyric", data),
  sendSong: (data) => electron.ipcRenderer.send("update-current-song", data),
  unblockMusic: (id, data, enabledSources) => electron.ipcRenderer.invoke("unblock-music", id, data, enabledSources),
  importCustomApiPlugin: () => electron.ipcRenderer.invoke("import-custom-api-plugin"),
  importLxMusicScript: () => electron.ipcRenderer.invoke("import-lx-music-script"),
  // 歌词窗口关闭事件
  onLyricWindowClosed: (callback) => {
    electron.ipcRenderer.on("lyric-window-closed", () => callback());
  },
  // 歌词窗口就绪事件（Vue 加载完成，可以接收数据）
  onLyricWindowReady: (callback) => {
    electron.ipcRenderer.on("lyric-window-ready", () => callback());
  },
  getAppUpdateState: () => electron.ipcRenderer.invoke("app-update:get-state"),
  checkAppUpdate: (manual = false) => electron.ipcRenderer.invoke("app-update:check", { manual }),
  downloadAppUpdate: () => electron.ipcRenderer.invoke("app-update:download"),
  installAppUpdate: () => electron.ipcRenderer.invoke("app-update:quit-and-install"),
  openAppUpdatePage: () => electron.ipcRenderer.invoke("app-update:open-release-page"),
  onAppUpdateState: (callback) => {
    electron.ipcRenderer.on("app-update:state", (_event, state) => callback(state));
  },
  removeAppUpdateListeners: () => {
    electron.ipcRenderer.removeAllListeners("app-update:state");
  },
  // 语言相关
  onLanguageChanged: (callback) => {
    electron.ipcRenderer.on("language-changed", (_event, locale) => {
      callback(locale);
    });
  },
  // 歌词缓存相关
  invoke: (channel, ...args) => {
    const validChannels = [
      "get-lyrics",
      "clear-lyrics-cache",
      "get-system-fonts",
      "get-cached-lyric",
      "cache-lyric",
      "clear-lyric-cache",
      "scan-local-music",
      "scan-local-music-with-stats",
      "parse-local-music-metadata"
    ];
    if (validChannels.includes(channel)) {
      return electron.ipcRenderer.invoke(channel, ...args);
    }
    return Promise.reject(new Error(`未授权的 IPC 通道: ${channel}`));
  },
  // 搜索建议
  getSearchSuggestions: (keyword) => electron.ipcRenderer.invoke("get-search-suggestions", keyword),
  // 落雪音乐 HTTP 请求（绕过 CORS）
  lxMusicHttpRequest: (request) => electron.ipcRenderer.invoke("lx-music-http-request", request),
  lxMusicHttpCancel: (requestId) => electron.ipcRenderer.invoke("lx-music-http-cancel", requestId),
  // 本地音乐扫描相关
  scanLocalMusic: (folderPath) => electron.ipcRenderer.invoke("scan-local-music", folderPath),
  scanLocalMusicWithStats: (folderPath) => electron.ipcRenderer.invoke("scan-local-music-with-stats", folderPath),
  parseLocalMusicMetadata: (filePaths) => electron.ipcRenderer.invoke("parse-local-music-metadata", filePaths)
};
const ipc = {
  // 发送消息到主进程（无返回值）
  send: (channel, ...args) => {
    electron.ipcRenderer.send(channel, ...args);
  },
  // 调用主进程方法（有返回值）
  invoke: (channel, ...args) => {
    return electron.ipcRenderer.invoke(channel, ...args);
  },
  // 监听主进程消息
  on: (channel, listener) => {
    const wrappedListener = (_event, ...args) => listener(...args);
    electron.ipcRenderer.on(channel, wrappedListener);
    return () => {
      electron.ipcRenderer.removeListener(channel, wrappedListener);
    };
  },
  // 移除所有监听器
  removeAllListeners: (channel) => {
    electron.ipcRenderer.removeAllListeners(channel);
  }
};
if (process.contextIsolated) {
  try {
    electron.contextBridge.exposeInMainWorld("electron", preload.electronAPI);
    electron.contextBridge.exposeInMainWorld("api", api);
    electron.contextBridge.exposeInMainWorld("ipcRenderer", ipc);
  } catch (error) {
    console.error(error);
  }
} else {
  window.electron = preload.electronAPI;
  window.api = api;
  window.ipcRenderer = ipc;
}
