"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
const utils$2 = require("@electron-toolkit/utils");
const electron = require("electron");
const path = require("path");
const Store = require("electron-store");
const node_crypto = require("node:crypto");
const FormData$1 = require("form-data");
const crypto = require("crypto");
const require$$0 = require("url");
const http = require("http");
const https = require("https");
const http2 = require("http2");
const util = require("util");
const stream = require("stream");
const require$$4 = require("assert");
const require$$1 = require("tty");
const os = require("os");
const zlib = require("zlib");
const events = require("events");
const fs = require("fs");
const fileType = require("file-type");
const flacTagger = require("flac-tagger");
const mm = require("music-metadata");
const NodeID3 = require("node-id3");
const fontList = require("font-list");
const fetch$1 = require("node-fetch");
const cors = require("cors");
const express = require("express");
const electronUpdater = require("electron-updater");
const match = require("@unblockneteasemusic/server");
function _interopNamespaceDefault(e) {
  const n = Object.create(null, { [Symbol.toStringTag]: { value: "Module" } });
  if (e) {
    for (const k in e) {
      if (k !== "default") {
        const d = Object.getOwnPropertyDescriptor(e, k);
        Object.defineProperty(n, k, d.get ? d : {
          enumerable: true,
          get: () => e[k]
        });
      }
    }
  }
  n.default = e;
  return Object.freeze(n);
}
const path__namespace = /* @__PURE__ */ _interopNamespaceDefault(path);
const http__namespace = /* @__PURE__ */ _interopNamespaceDefault(http);
const https__namespace = /* @__PURE__ */ _interopNamespaceDefault(https);
const os__namespace = /* @__PURE__ */ _interopNamespaceDefault(os);
const fs__namespace = /* @__PURE__ */ _interopNamespaceDefault(fs);
const mm__namespace = /* @__PURE__ */ _interopNamespaceDefault(mm);
const NodeID3__namespace = /* @__PURE__ */ _interopNamespaceDefault(NodeID3);
const LANGUAGE_DISPLAY_NAMES = {
  "zh-CN": "简体中文",
  "zh-Hant": "繁體中文",
  "en-US": "English",
  "ja-JP": "日本語",
  "ko-KR": "한국어"
};
const DEFAULT_LANGUAGE = "zh-CN";
const LANGUAGE_PRIORITY = {
  "zh-CN": 1,
  "zh-Hant": 2,
  "en-US": 3,
  "ja-JP": 4,
  "ko-KR": 5
};
const artist$4 = {
  hotSongs: "Hot Songs",
  albums: "Albums",
  description: "Artist Introduction"
};
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: artist$4
}, Symbol.toStringTag, { value: "Module" }));
const common$5 = {
  play: "Play",
  next: "Next",
  previous: "Previous",
  volume: "Volume",
  settings: "Settings",
  search: "Search",
  loading: "Loading...",
  loadingMore: "Loading more...",
  alipay: "Alipay",
  wechat: "WeChat Pay",
  on: "On",
  off: "Off",
  show: "Show",
  hide: "Hide",
  confirm: "Confirm",
  cancel: "Cancel",
  clear: "Clear",
  configure: "Configure",
  open: "Open",
  modify: "Modify",
  success: "Operation Successful",
  error: "Operation Failed",
  warning: "Warning",
  info: "Info",
  save: "Save",
  delete: "Delete",
  refresh: "Refresh",
  retry: "Retry",
  reset: "Reset",
  loadFailed: "Load Failed",
  noData: "No data",
  back: "Back",
  copySuccess: "Copied to clipboard",
  copyFailed: "Copy failed",
  validation: {
    required: "This field is required",
    invalidInput: "Invalid input",
    selectRequired: "Please select an option",
    numberRange: "Please enter a number between {min} and {max}"
  },
  viewMore: "View More",
  noMore: "No more",
  selectAll: "Select All",
  playAll: "Play All",
  expand: "Expand",
  collapse: "Collapse",
  songCount: "{count} songs",
  language: "Language",
  today: "Today",
  yesterday: "Yesterday",
  tray: {
    show: "Show",
    quit: "Quit",
    playPause: "Play/Pause",
    prev: "Previous",
    next: "Next",
    pause: "Pause",
    play: "Play",
    favorite: "Favorite"
  }
};
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: common$5
}, Symbol.toStringTag, { value: "Module" }));
const comp$4 = {
  more: "More",
  homeListItem: {
    loading: "Loading..."
  },
  installApp: {
    description: "Install the application for a better experience",
    noPrompt: "Do not prompt again",
    install: "Install now",
    cancel: "Cancel",
    download: "Download",
    downloadFailed: "Download failed",
    downloadComplete: "Download complete",
    downloadProblem: "Download problem? Go to",
    downloadProblemLinkText: "Download the latest version"
  },
  playlistDrawer: {
    title: "Add to playlist",
    createPlaylist: "Create new playlist",
    cancelCreate: "Cancel create",
    create: "Create",
    playlistName: "Playlist name",
    privatePlaylist: "Private playlist",
    publicPlaylist: "Public playlist",
    createSuccess: "Playlist created successfully",
    createFailed: "Playlist creation failed",
    addSuccess: "Song added successfully",
    addFailed: "Song addition failed",
    private: "Private",
    public: "Public",
    count: "songs",
    loginFirst: "Please login first",
    getPlaylistFailed: "Get playlist failed",
    inputPlaylistName: "Please enter the playlist name"
  },
  update: {
    title: "New version found",
    currentVersion: "Current version",
    cancel: "Do not update",
    checking: "Checking for updates...",
    prepareDownload: "Preparing to download...",
    downloading: "Downloading...",
    readyToInstall: "The update package is ready to install",
    nowUpdate: "Update now",
    downloadFailed: "Download failed, please try again or download manually",
    startFailed: "Start download failed, please try again or download manually",
    autoUpdateFailed: "Automatic update failed",
    openOfficialSite: "Open official download page",
    manualFallbackHint: "If automatic update fails, you can download the latest version from the official release page.",
    noDownloadUrl: "No suitable installation package found for the current system, please download manually",
    installConfirmTitle: "Install Update",
    installConfirmContent: "Do you want to close the application and install the update?",
    manualInstallTip: "If the installer does not open automatically after closing the application, please find the file in your download folder and open it manually.",
    yesInstall: "Install Now",
    noThanks: "Later",
    fileLocation: "File Location",
    copy: "Copy Path",
    copySuccess: "Path copied to clipboard",
    copyFailed: "Copy failed",
    backgroundDownload: "Background Download"
  },
  disclaimer: {
    title: "Terms of Use",
    warning: "This application is a development test version. Functions are not yet perfect, and there may be many problems and bugs. It is for learning and exchange only.",
    item1: "This application is for personal learning, research and technical exchange only. Please do not use it for any commercial purposes.",
    item2: "Please delete it within 24 hours after downloading. If you need to use it for a long time, please support the genuine music service.",
    item3: "By using this application, you understand and assume the relevant risks. The developer is not responsible for any loss.",
    agree: "I have read and agree",
    disagree: "Disagree and Exit"
  },
  donate: {
    title: "Support Developer",
    subtitle: "Your support is my motivation",
    tip: "Donation is completely voluntary. All functions can be used normally without donation. Thank you for your understanding and support!",
    wechat: "WeChat",
    alipay: "Alipay",
    wechatQR: "WeChat QR Code",
    alipayQR: "Alipay QR Code",
    scanTip: "Please use your phone to scan the QR code above to donate",
    enterApp: "Enter App",
    noForce: "No forced donation, click to enter"
  },
  coffee: {
    title: "Buy me a coffee",
    alipay: "Alipay",
    wechat: "Wechat",
    alipayQR: "Alipay QR code",
    wechatQR: "Wechat QR code",
    coffeeDesc: "A cup of coffee, a support",
    coffeeDescLinkText: "View more",
    groupText: "Wechat Public Account: AlgerMusic",
    messages: {
      copySuccess: "Copied to clipboard"
    },
    donateList: "Buy me a coffee"
  },
  playlistType: {
    title: "Playlist Category",
    showAll: "Show all",
    hide: "Hide some"
  },
  recommendAlbum: {
    title: "Latest Album"
  },
  recommendSinger: {
    title: "Daily Recommendation",
    songlist: "Daily Recommendation List"
  },
  recommendSonglist: {
    title: "Weekly Hot Music",
    empty: "No playlists available"
  },
  dailyRecommend: {
    title: "Daily Recommendation",
    badge: "Recommended",
    empty: "No recommended songs",
    intelligenceHint: "Turn on Intelligence Mode to discover more music you love"
  },
  recommendMV: {
    title: "Recommended MVs"
  },
  newAlbum: {
    title: "Albums",
    empty: "No new albums"
  },
  recommendNewMusic: {
    title: "New Songs"
  },
  privateContent: {
    title: "Exclusive Content"
  },
  djProgram: {
    title: "Recommended Radio"
  },
  homeHero: {
    dailyRecommend: "Daily Recommend",
    songs: "Songs",
    playNow: "Play Now",
    intelligenceMode: "Intelligence Mode",
    intelligenceModeOn: "On Air",
    intelligenceModeDesc: "Start smart recommendation",
    intelligenceModeActiveDesc: "Smart recommendations based on your taste",
    startIntelligence: "Start",
    stopIntelligence: "Stop",
    playing: "Playing",
    toplistDesc: "Trending now",
    mvDesc: "Music videos",
    playlistDesc: "Curated playlists",
    personalFm: "Personal FM",
    discoverMusic: "Discover Music",
    personalFmDesc: "Based on your taste",
    recentPlays: "Recent Plays",
    viewAll: "View All",
    followedArtists: "Followed Artists",
    newSongs: " new songs",
    fromFollowedArtists: "From artists you follow",
    recommendNewMusic: "New Music",
    newSongExpress: "New Releases",
    discoverNewReleases: "Discover the latest releases",
    hotPlaylists: "Hot Playlists",
    hotArtists: "Hot Artists",
    hotArtistsTitle: "Popular Artists",
    hotArtistsDesc: "Most popular artists right now",
    fmTrash: "Dislike",
    fmNext: "Next",
    quickNav: {
      myFavorite: "My Favorites",
      playHistory: "History",
      myProfile: "My Profile",
      toplist: "Top Charts"
    }
  },
  searchBar: {
    login: "Login",
    toLogin: "To Login",
    logout: "Logout",
    set: "Settings",
    theme: "Theme",
    restart: "Restart",
    refresh: "Refresh",
    currentVersion: "Current Version",
    searchPlaceholder: "Search for something...",
    zoom: "Zoom",
    zoom100: "Zoom 100%",
    resetZoom: "Reset Zoom",
    zoomDefault: "Default Zoom",
    tabPlaylist: "Playlist",
    tabMv: "MV",
    tabCharts: "Charts",
    cancelSearch: "Cancel",
    intelligenceMode: "Intelligence Mode",
    exitIntelligence: "Exit Intelligence Mode"
  },
  titleBar: {
    closeTitle: "Choose how to close",
    minimizeToTray: "Minimize to Tray",
    exitApp: "Exit App",
    rememberChoice: "Remember my choice",
    closeApp: "Close App"
  },
  userPlayList: {
    title: "{name}'s Playlist"
  },
  musicList: {
    searchSongs: "Search Songs",
    noSearchResults: "No search results",
    switchToNormal: "Switch to normal layout",
    switchToCompact: "Switch to compact layout",
    playAll: "Play All",
    collect: "Collect",
    collectSuccess: "Collect Success",
    cancelCollectSuccess: "Cancel Collect Success",
    cancelCollect: "Cancel Collect",
    addToPlaylist: "Add to Playlist",
    addToPlaylistSuccess: "Add to Playlist Success",
    operationFailed: "Operation Failed",
    songsAlreadyInPlaylist: "Songs already in playlist",
    locateCurrent: "Locate current song",
    historyRecommend: "Daily History",
    fetchDatesFailed: "Failed to fetch dates",
    fetchSongsFailed: "Failed to fetch songs",
    noSongs: "No songs"
  },
  playlist: {
    import: {
      button: "Import Playlist",
      title: "Import Playlist",
      description: "Import playlists via metadata, text, or links",
      linkTab: "Import by Link",
      textTab: "Import by Text",
      localTab: "Import by Metadata",
      linkPlaceholder: "Enter playlist links, one per line",
      textPlaceholder: "Enter song information in format: Song Name Artist Name",
      localPlaceholder: "Enter song metadata in JSON format",
      linkTips: "Supported link sources:",
      linkTip1: "Copy links after sharing playlists to WeChat/Weibo/QQ",
      linkTip2: "Directly copy playlist/profile links",
      linkTip3: "Directly copy article links",
      textTips: "Enter song information, one song per line",
      textFormat: "Format: Song Name Artist Name",
      localTips: "Add song metadata",
      localFormat: "Format example:",
      songNamePlaceholder: "Song Name",
      artistNamePlaceholder: "Artist Name",
      albumNamePlaceholder: "Album Name",
      addSongButton: "Add Song",
      addLinkButton: "Add Link",
      options: "Options",
      importToStarPlaylist: "Import to My Favorite Music",
      playlistNamePlaceholder: "Enter playlist name",
      importButton: "Start Import",
      emptyLinkWarning: "Please enter playlist links",
      emptyTextWarning: "Please enter song information",
      emptyLocalWarning: "Please enter song metadata",
      invalidJsonFormat: "Invalid JSON format",
      importSuccess: "Import task created successfully",
      importFailed: "Import failed",
      importStatus: "Import Status",
      refresh: "Refresh",
      taskId: "Task ID",
      status: "Status",
      successCount: "Success Count",
      failReason: "Failure Reason",
      unknownError: "Unknown error",
      statusPending: "Pending",
      statusProcessing: "Processing",
      statusSuccess: "Success",
      statusFailed: "Failed",
      statusUnknown: "Unknown",
      taskList: "Task List",
      taskListTitle: "Import Task List",
      action: "Action",
      select: "Select",
      fetchTaskListFailed: "Failed to fetch task list",
      noTasks: "No import tasks",
      clearTasks: "Clear Tasks",
      clearTasksConfirmTitle: "Confirm Clear",
      clearTasksConfirmContent: "Are you sure you want to clear all import task records? This action cannot be undone.",
      confirm: "Confirm",
      cancel: "Cancel",
      clearTasksSuccess: "Task list cleared",
      clearTasksFailed: "Failed to clear task list"
    }
  },
  settings: "Settings",
  user: "User",
  toplist: "Toplist",
  history: "History",
  list: "Playlist",
  mv: "MV",
  home: "Home",
  search: "Search",
  album: "Album",
  localMusic: "Local Music",
  pages: {
    toplist: {
      desc: "The most authoritative music charts, discover the hottest music"
    },
    mv: {
      desc: "Explore amazing video content",
      loadingMore: "Loading more...",
      noMore: "— All content loaded —",
      area: {
        all: "All",
        mainland: "Mainland",
        hktw: "HK/TW",
        western: "Western",
        japan: "Japan",
        korea: "Korea"
      }
    },
    list: {
      desc: "Discover more great playlists",
      dailyRecommend: "Daily Picks"
    },
    search: {
      desc: "Explore the hottest search trends"
    },
    album: {
      area: {
        all: "All",
        chinese: "Chinese",
        western: "Western",
        korea: "Korea",
        japan: "Japan"
      }
    }
  }
};
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: comp$4
}, Symbol.toStringTag, { value: "Module" }));
const donation$4 = {
  description: "Your donation will be used to support development and maintenance work, including but not limited to server maintenance, domain name renewal, etc.",
  message: "You can leave your email or github name when leaving a message.",
  refresh: "Refresh List",
  toDonateList: "Buy me a coffee",
  title: "Donation List",
  noMessage: "No Message"
};
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: donation$4
}, Symbol.toStringTag, { value: "Module" }));
const download$4 = {
  title: "Download Manager",
  localMusic: "Local Music",
  count: "{count} songs in total",
  clearAll: "Clear All",
  settings: "Settings",
  tabs: {
    downloading: "Downloading",
    downloaded: "Downloaded"
  },
  empty: {
    noTasks: "No download tasks",
    noDownloaded: "No downloaded songs",
    noDownloadedHint: "Download your favorite songs to listen offline"
  },
  progress: {
    total: "Total Progress: {progress}%"
  },
  status: {
    downloading: "Downloading",
    completed: "Completed",
    failed: "Failed",
    unknown: "Unknown"
  },
  artist: {
    unknown: "Unknown Artist"
  },
  delete: {
    title: "Delete Confirmation",
    message: 'Are you sure you want to delete "{filename}"? This action cannot be undone.',
    confirm: "Delete",
    cancel: "Cancel",
    success: "Successfully deleted",
    failed: "Failed to delete",
    fileNotFound: "File not found or moved, removed from records",
    recordRemoved: "Failed to delete file, but removed from records"
  },
  clear: {
    title: "Clear Download Records",
    message: "Are you sure you want to clear all download records? This will not delete the actual music files, but will clear all records.",
    confirm: "Clear",
    cancel: "Cancel",
    success: "Download records cleared",
    failed: "Failed to clear download records"
  },
  message: {
    downloadComplete: "{filename} download completed",
    downloadFailed: "{filename} download failed: {error}"
  },
  loading: "Loading...",
  playStarted: "Play started: {name}",
  playFailed: "Play failed: {name}",
  path: {
    copy: "Copy Path",
    copied: "Path copied to clipboard",
    copyFailed: "Failed to copy path"
  },
  settingsPanel: {
    title: "Download Settings",
    path: "Download Location",
    pathDesc: "Set where your music files will be saved",
    pathPlaceholder: "Please select download path",
    noPathSelected: "Please select download path first",
    select: "Select Folder",
    open: "Open Folder",
    saveLyric: "Save Lyrics File",
    saveLyricDesc: "Save a separate .lrc lyrics file alongside the downloaded song",
    fileFormat: "Filename Format",
    fileFormatDesc: "Set how downloaded music files will be named",
    customFormat: "Custom Format",
    separator: "Separator",
    separators: {
      dash: "Space-dash-space",
      underscore: "Underscore",
      space: "Space"
    },
    dragToArrange: "Sort or use arrow buttons to arrange:",
    formatVariables: "Available variables",
    preview: "Preview:",
    saveSuccess: "Download settings saved",
    presets: {
      songArtist: "Song - Artist",
      artistSong: "Artist - Song",
      songOnly: "Song only"
    },
    components: {
      songName: "Song name",
      artistName: "Artist name",
      albumName: "Album name"
    }
  }
};
const __vite_glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: download$4
}, Symbol.toStringTag, { value: "Module" }));
const favorite$4 = {
  title: "Favorites",
  count: "Total {count}",
  batchDownload: "Batch Download",
  download: "Download ({count})",
  emptyTip: "No favorite songs yet",
  downloadSuccess: "Download completed",
  downloadFailed: "Download failed",
  downloading: "Downloading, please wait...",
  selectSongsFirst: "Please select songs to download first",
  descending: "Descending",
  ascending: "Ascending"
};
const __vite_glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: favorite$4
}, Symbol.toStringTag, { value: "Module" }));
const history$4 = {
  title: "Play History",
  heatmapTitle: "Heatmap",
  playCount: "{count}",
  getHistoryFailed: "Failed to get play history",
  categoryTabs: {
    songs: "Songs",
    playlists: "Playlists",
    albums: "Albums",
    podcasts: "Podcasts"
  },
  podcastTabs: {
    episodes: "Episodes",
    radios: "Radios"
  },
  tabs: {
    all: "All Records",
    local: "Local Records",
    cloud: "Cloud Records"
  },
  getCloudRecordFailed: "Failed to get cloud records",
  needLogin: "Please login with cookie to view cloud records",
  merging: "Merging records...",
  noDescription: "No description",
  noData: "No records",
  heatmap: {
    title: "Play Heatmap",
    loading: "Loading data...",
    unit: "plays",
    footerText: "Hover to view details",
    playCount: "Played {count} times",
    topSongs: "Top songs of the day",
    times: "times",
    totalPlays: "Total Plays",
    activeDays: "Active Days",
    noData: "No play records",
    colorTheme: "Color Theme",
    colors: {
      green: "Green",
      blue: "Blue",
      orange: "Orange",
      purple: "Purple",
      red: "Red"
    },
    mostPlayedSong: "Most Played Song",
    mostActiveDay: "Most Active Day",
    latestNightSong: "Latest Night Song"
  }
};
const __vite_glob_0_6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: history$4
}, Symbol.toStringTag, { value: "Module" }));
const localMusic$4 = {
  title: "Local Music",
  scanFolder: "Scan Folder",
  removeFolder: "Remove Folder",
  scanning: "Scanning...",
  scanComplete: "Scan Complete",
  playAll: "Play All",
  search: "Search local music",
  emptyState: "No local music found. Please select a folder to scan.",
  fileNotFound: "File not found or has been moved",
  rescan: "Rescan",
  songCount: "{count} songs"
};
const __vite_glob_0_7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: localMusic$4
}, Symbol.toStringTag, { value: "Module" }));
const login$4 = {
  title: {
    qr: "QR Code Login",
    phone: "Phone Login",
    cookie: "Cookie Login",
    uid: "UID Login"
  },
  qrTip: "Scan with NetEase Cloud Music APP",
  phoneTip: "Login with NetEase Cloud account",
  tokenTip: "Enter a valid NetEase Cloud Music Cookie to login",
  uidTip: "Enter User ID for quick login",
  placeholder: {
    phone: "Phone Number",
    password: "Password",
    cookie: "Please enter NetEase Cloud Music Cookie (token)",
    uid: "Please enter User ID (UID)"
  },
  button: {
    login: "Login",
    switchToQr: "QR Code Login",
    switchToPhone: "Phone Login",
    switchToToken: "Use Cookie Login",
    switchToUid: "UID Login",
    backToQr: "Back to QR Code Login",
    cookieLogin: "Cookie Login",
    autoGetCookie: "Auto Get Cookie",
    refresh: "Click to Refresh",
    refreshing: "Refreshing...",
    refreshQr: "Refresh QR Code"
  },
  message: {
    loginSuccess: "Login successful",
    loginFailed: "Login failed",
    tokenLoginSuccess: "Cookie login successful",
    uidLoginSuccess: "UID login successful",
    loadError: "Error loading login information",
    qrCheckError: "Error checking QR code status",
    tokenRequired: "Please enter Cookie",
    tokenInvalid: "Invalid Cookie, please check and try again",
    uidRequired: "Please enter User ID",
    uidInvalid: "Invalid User ID or user does not exist",
    uidLoginFailed: "UID login failed, please check if User ID is correct",
    phoneRequired: "Please enter phone number",
    passwordRequired: "Please enter password",
    phoneLoginFailed: "Phone login failed, please check if phone number and password are correct",
    autoGetCookieSuccess: "Auto get Cookie successful",
    autoGetCookieFailed: "Auto get Cookie failed",
    autoGetCookieTip: "Will open NetEase Cloud Music login page, please complete login and close the window",
    qrCheckFailed: "Failed to check QR code status, please refresh and try again",
    qrLoading: "Loading QR code...",
    qrExpired: "QR code has expired, please click to refresh",
    qrExpiredShort: "QR code expired",
    qrExpiredWarning: "QR code has expired, please click to refresh for a new one",
    qrScanned: "QR code scanned, please confirm login on your phone",
    qrScannedShort: "Scanned",
    qrScannedInfo: "QR code scanned, please confirm login on your phone",
    qrConfirmed: "Login successful, redirecting...",
    qrGenerating: "Generating QR code..."
  },
  qrTitle: "NetEase Cloud Music QR Code Login",
  uidWarning: "Note: UID login is only for viewing user public information and cannot access features that require login permissions."
};
const __vite_glob_0_8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: login$4
}, Symbol.toStringTag, { value: "Module" }));
const player$4 = {
  nowPlaying: "Now Playing",
  playlist: "Playlist",
  lyrics: "Lyrics",
  previous: "Previous",
  play: "Play",
  pause: "Pause",
  next: "Next",
  volumeUp: "Volume Up",
  volumeDown: "Volume Down",
  mute: "Mute",
  unmute: "Unmute",
  songNum: "Song Number: {num}",
  addCorrection: "Add {num} seconds",
  subtractCorrection: "Subtract {num} seconds",
  playFailed: "Play Failed, Play Next Song",
  parseFailedPlayNext: "Song parsing failed, playing next",
  consecutiveFailsError: "Playback error, possibly due to network issues or invalid source. Please switch playlist or try again later",
  playMode: {
    sequence: "Sequence",
    loop: "Loop",
    random: "Random"
  },
  fullscreen: {
    enter: "Enter Fullscreen",
    exit: "Exit Fullscreen"
  },
  close: "Close",
  modeHint: {
    single: "Single",
    list: "Next"
  },
  lrc: {
    noLrc: "No lyrics, please enjoy",
    noAutoScroll: "This lyrics does not support auto-scroll"
  },
  reparse: {
    title: "Select Music Source",
    desc: "Click a source to directly reparse the current song. This source will be used next time this song plays.",
    success: "Reparse successful",
    failed: "Reparse failed",
    warning: "Please select a music source",
    bilibiliNotSupported: "Bilibili videos do not support reparsing",
    processing: "Processing...",
    clear: "Clear Custom Source",
    customApiFailed: "Custom API parsing failed, trying built-in sources...",
    customApiError: "Custom API request error, trying built-in sources..."
  },
  playBar: {
    expand: "Expand Lyrics",
    collapse: "Collapse Lyrics",
    like: "Like",
    lyric: "Lyric",
    noSongPlaying: "No song playing",
    eq: "Equalizer",
    playList: "Play List",
    reparse: "Reparse",
    miniPlayBar: "Mini Play Bar",
    playMode: {
      sequence: "Sequence",
      loop: "Loop",
      random: "Random"
    },
    play: "Play",
    pause: "Pause",
    prev: "Previous",
    next: "Next",
    volume: "Volume",
    favorite: "Favorite {name}",
    unFavorite: "Unfavorite {name}",
    playbackSpeed: "Playback Speed",
    advancedControls: "Advanced Controls",
    intelligenceMode: {
      title: "Intelligence Mode",
      needCookieLogin: "Please login with Cookie method to use Intelligence Mode",
      noFavoritePlaylist: "Favorite playlist not found",
      noLikedSongs: "You have no liked songs yet",
      loading: "Loading Intelligence Mode",
      success: "Loaded {count} songs",
      failed: "Failed to get Intelligence Mode list",
      error: "Intelligence Mode error"
    }
  },
  eq: {
    title: "Equalizer",
    reset: "Reset",
    on: "On",
    off: "Off",
    bass: "Bass",
    midrange: "Midrange",
    treble: "Treble",
    presets: {
      flat: "Flat",
      pop: "Pop",
      rock: "Rock",
      classical: "Classical",
      jazz: "Jazz",
      electronic: "Electronic",
      hiphop: "Hip-Hop",
      rb: "R&B",
      metal: "Metal",
      vocal: "Vocal",
      dance: "Dance",
      acoustic: "Acoustic",
      custom: "Custom"
    }
  },
  // Playback settings
  settings: {
    title: "Playback Settings",
    playbackSpeed: "Playback Speed"
  },
  // Sleep timer related
  sleepTimer: {
    title: "Sleep Timer",
    cancel: "Cancel Timer",
    timeMode: "By Time",
    songsMode: "By Songs",
    playlistEnd: "After Playlist",
    afterPlaylist: "After Playlist Ends",
    activeUntilEnd: "Active until end of playlist",
    minutes: "min",
    hours: "hr",
    songs: "songs",
    set: "Set",
    timerSetSuccess: "Timer set for {minutes} minutes",
    songsSetSuccess: "Timer set for {songs} songs",
    playlistEndSetSuccess: "Timer set to end after playlist",
    timerCancelled: "Sleep timer cancelled",
    timerEnded: "Sleep timer ended",
    playbackStopped: "Music playback stopped",
    minutesRemaining: "{minutes} min remaining",
    songsRemaining: "{count} songs remaining"
  },
  playList: {
    clearAll: "Clear Playlist",
    alreadyEmpty: "Playlist is already empty",
    cleared: "Playlist cleared",
    empty: "Playlist is empty",
    clearConfirmTitle: "Clear Playlist",
    clearConfirmContent: "This will clear all songs in the playlist and stop the current playback. Continue?"
  }
};
const __vite_glob_0_9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: player$4
}, Symbol.toStringTag, { value: "Module" }));
const podcast$4 = {
  podcast: "Podcast",
  mySubscriptions: "My Subscriptions",
  discover: "Discover",
  categories: "Categories",
  todayPerfered: "Today's Picks",
  recommended: "Recommended",
  hotRanking: "Hot",
  newRanking: "New",
  subscribeCount: "Subscribers",
  programCount: "Episodes",
  subscribe: "Subscribe",
  subscribed: "Subscribed",
  unsubscribe: "Unsubscribe",
  unsubscribed: "Unsubscribed",
  subscribeSuccess: "Subscribed successfully",
  unsubscribeFailed: "Failed to unsubscribe",
  subscribeFailed: "Failed to subscribe",
  radioDetail: "Radio Detail",
  programList: "Episodes",
  playProgram: "Play",
  recentPlayed: "Recently Played",
  listeners: "Listeners",
  noSubscriptions: "No subscriptions",
  goDiscover: "Discover Podcasts",
  searchPodcast: "Search Podcast",
  category: "Category",
  all: "All",
  dj: "DJ",
  episodes: "Eps",
  playAll: "Play All",
  popularCategories: "Popular Categories",
  allCategories: "All Categories",
  categoryRadios: "Category Radios",
  exploreCategoryRadios: "Explore more amazing radios",
  hotRadios: "Hot Radios",
  noCategoryRadios: "No radios in this category",
  searchPlaceholder: "Search podcasts, episodes...",
  searchResults: "Search Results"
};
const __vite_glob_0_10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: podcast$4
}, Symbol.toStringTag, { value: "Module" }));
const search$4 = {
  title: {
    hotSearch: "Hot Search",
    searchList: "Search Results",
    searchHistory: "Search History"
  },
  button: {
    clear: "Clear",
    back: "Back",
    playAll: "Play All"
  },
  loading: {
    more: "Loading...",
    failed: "Search failed",
    searching: "Searching..."
  },
  noMore: "No more results",
  error: {
    searchFailed: "Search failed"
  },
  search: {
    single: "Single",
    album: "Album",
    playlist: "Playlist",
    mv: "MV",
    djradio: "Podcast",
    bilibili: "Bilibili"
  },
  history: "Search History",
  hot: "Hot Searches",
  suggestions: "Search Suggestions"
};
const __vite_glob_0_11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: search$4
}, Symbol.toStringTag, { value: "Module" }));
const settings$4 = {
  theme: "Theme",
  language: "Language",
  regard: "About",
  logout: "Logout",
  sections: {
    basic: "Basic Settings",
    playback: "Playback Settings",
    application: "Application Settings",
    network: "Network Settings",
    system: "System Management",
    donation: "Donation",
    about: "About"
  },
  basic: {
    themeMode: "Theme Mode",
    themeModeDesc: "Switch between light/dark theme",
    autoTheme: "Follow System",
    manualTheme: "Manual Switch",
    language: "Language Settings",
    languageDesc: "Change display language",
    tokenManagement: "Cookie Management",
    tokenManagementDesc: "Manage NetEase Cloud Music login Cookie",
    tokenStatus: "Current Cookie Status",
    tokenSet: "Set",
    tokenNotSet: "Not Set",
    setToken: "Set Cookie",
    modifyToken: "Modify Cookie",
    clearToken: "Clear Cookie",
    font: "Font Settings",
    fontDesc: "Select fonts, prioritize fonts in order",
    fontScope: {
      global: "Global",
      lyric: "Lyrics Only"
    },
    animation: "Animation Speed",
    animationDesc: "Enable/disable animations",
    animationSpeed: {
      slow: "Very Slow",
      normal: "Normal",
      fast: "Very Fast"
    },
    fontPreview: {
      title: "Font Preview",
      chinese: "Chinese",
      english: "English",
      japanese: "Japanese",
      korean: "Korean",
      chineseText: "静夜思 床前明月光 疑是地上霜",
      englishText: "The quick brown fox jumps over the lazy dog",
      japaneseText: "あいうえお かきくけこ さしすせそ",
      koreanText: "가나다라마 바사아자차 카타파하"
    },
    gpuAcceleration: "GPU Acceleration",
    gpuAccelerationDesc: "Enable or disable hardware acceleration, can improve rendering performance but may increase GPU load",
    gpuAccelerationRestart: "Changing GPU acceleration settings requires application restart to take effect",
    gpuAccelerationChangeSuccess: "GPU acceleration settings updated, restart application to take effect",
    gpuAccelerationChangeError: "Failed to update GPU acceleration settings",
    tabletMode: "Tablet Mode",
    tabletModeDesc: "Enabling tablet mode allows using PC-style interface on mobile devices"
  },
  playback: {
    quality: "Audio Quality",
    qualityDesc: "Select music playback quality (VIP)",
    qualityOptions: {
      standard: "Standard",
      higher: "Higher",
      exhigh: "Extreme",
      lossless: "Lossless",
      hires: "Hi-Res",
      jyeffect: "HD Surround",
      sky: "Immersive",
      dolby: "Dolby Atmos",
      jymaster: "Master"
    },
    musicSources: "Music Sources",
    musicSourcesDesc: "Select music sources for song resolution",
    musicSourcesWarning: "At least one music source must be selected",
    musicUnblockEnable: "Enable Music Unblocking",
    musicUnblockEnableDesc: "When enabled, attempts to resolve unplayable songs",
    configureMusicSources: "Configure Sources",
    selectedMusicSources: "Selected sources:",
    noMusicSources: "No sources selected",
    gdmusicInfo: "GD Music Station intelligently resolves music from multiple platforms automatically",
    autoPlay: "Auto Play",
    autoPlayDesc: "Auto resume playback when reopening the app",
    audioDevice: "Audio Output Device",
    audioDeviceDesc: "Select audio output device such as speakers, headphones or Bluetooth devices",
    testAudio: "Test",
    selectAudioDevice: "Select output device",
    showStatusBar: "Show Status Bar",
    showStatusBarContent: "You can display the music control function in your mac status bar (effective after a restart)",
    fallbackParser: "Fallback Parser (GD Music)",
    fallbackParserDesc: 'When "GD Music" is checked and regular sources fail, this service will be used.',
    parserGD: "GD Music (Built-in)",
    parserCustom: "Custom API",
    // Source labels
    sourceLabels: {
      migu: "Migu",
      kugou: "Kugou",
      kuwo: "Kuwo",
      pyncmd: "NetEase (Built-in)",
      qq: "QQ Music",
      joox: "JOOX",
      bilibili: "Bilibili",
      gdmusic: "GD Music",
      lxMusic: "LX Music",
      custom: "Custom API"
    },
    customApi: {
      sectionTitle: "Custom API Settings",
      importConfig: "Import JSON Config",
      currentSource: "Current Source",
      notImported: "No custom source imported yet.",
      importSuccess: "Successfully imported source: {name}",
      importFailed: "Import failed: {message}",
      enableHint: "Import a JSON config file to enable",
      status: {
        imported: "Custom Source Imported",
        notImported: "Not Imported"
      }
    },
    lxMusic: {
      tabs: {
        sources: "Source Selection",
        lxMusic: "LX Music",
        customApi: "Custom API"
      },
      scripts: {
        title: "Imported Scripts",
        importLocal: "Import Local",
        importOnline: "Import Online",
        urlPlaceholder: "Enter LX Music Script URL",
        importBtn: "Import",
        empty: "No imported LX Music scripts",
        notConfigured: "Not configured (Configure in LX Music Tab)",
        importHint: "Import compatible custom API plugins to extend sources",
        noScriptWarning: "Please import LX Music script first",
        noSelectionWarning: "Please select an LX Music source first",
        notFound: "Source not found",
        switched: "Switched to source: {name}",
        deleted: "Deleted source: {name}",
        enterUrl: "Please enter script URL",
        invalidUrl: "Invalid URL format",
        invalidScript: "Invalid LX Music script, globalThis.lx code not found",
        nameRequired: "Name cannot be empty",
        renameSuccess: "Rename successful"
      }
    }
  },
  application: {
    closeAction: "Close Action",
    closeActionDesc: "Choose action when closing window",
    closeOptions: {
      ask: "Ask Every Time",
      minimize: "Minimize to Tray",
      close: "Exit Directly"
    },
    shortcut: "Shortcut Settings",
    shortcutDesc: "Customize global shortcuts",
    download: "Download Management",
    downloadDesc: "Always show download list button",
    unlimitedDownload: "Unlimited Download",
    unlimitedDownloadDesc: "Enable unlimited download mode for music , default limit 300 songs",
    downloadPath: "Download Directory",
    downloadPathDesc: "Choose download location for music files",
    remoteControl: "Remote Control",
    remoteControlDesc: "Set remote control function"
  },
  network: {
    apiPort: "Music API Port",
    apiPortDesc: "Restart required after modification",
    proxy: "Proxy Settings",
    proxyDesc: "Enable proxy when unable to access music",
    proxyHost: "Proxy Host",
    proxyHostPlaceholder: "Enter proxy host",
    proxyPort: "Proxy Port",
    proxyPortPlaceholder: "Enter proxy port",
    realIP: "RealIP Settings",
    realIPDesc: "Use realIP parameter with mainland China IP to resolve access restrictions abroad",
    messages: {
      proxySuccess: "Proxy settings saved, restart required to take effect",
      proxyError: "Please check your input",
      realIPSuccess: "RealIP settings saved",
      realIPError: "Please enter a valid IP address"
    }
  },
  system: {
    cache: "Cache Management",
    cacheDesc: "Clear cache",
    diskCache: "Disk Cache",
    diskCacheDesc: "Cache played music and lyrics on local disk to speed up repeated playback",
    cacheDirectory: "Cache Directory",
    cacheDirectoryDesc: "Custom directory for music and lyric cache files",
    selectDirectory: "Select Directory",
    openDirectory: "Open Directory",
    cacheMaxSize: "Cache Size Limit",
    cacheMaxSizeDesc: "Older cache items are cleaned automatically when limit is reached",
    cleanupPolicy: "Cleanup Policy",
    cleanupPolicyDesc: "Auto cleanup rule when cache reaches the size limit",
    cleanupPolicyOptions: {
      lru: "Least Recently Used",
      fifo: "First In, First Out"
    },
    cacheStatus: "Cache Status",
    cacheStatusDesc: "Used {used} / Limit {limit}",
    cacheStatusDetail: "Music {musicCount}, Lyrics {lyricCount}",
    manageDiskCache: "Manual Disk Cache Cleanup",
    manageDiskCacheDesc: "Clean cache by category",
    clearMusicCache: "Clear Music Cache",
    clearLyricCache: "Clear Lyric Cache",
    clearAllCache: "Clear All Cache",
    switchDirectoryMigrateTitle: "Existing Cache Detected",
    switchDirectoryMigrateContent: "Do you want to migrate old cache files to the new directory?",
    switchDirectoryMigrateConfirm: "Migrate",
    switchDirectoryDestroyTitle: "Destroy Old Cache",
    switchDirectoryDestroyContent: "If you do not migrate, do you want to destroy old cache files in the previous directory?",
    switchDirectoryDestroyConfirm: "Destroy",
    switchDirectoryKeepOld: "Keep Old Cache",
    cacheClearTitle: "Select cache types to clear:",
    cacheTypes: {
      history: {
        label: "Play History",
        description: "Clear played song records"
      },
      favorite: {
        label: "Favorites",
        description: "Clear local favorite songs (cloud favorites not affected)"
      },
      user: {
        label: "User Data",
        description: "Clear login info and user-related data"
      },
      settings: {
        label: "App Settings",
        description: "Clear all custom app settings"
      },
      downloads: {
        label: "Download History",
        description: "Clear download history (downloaded files not affected)"
      },
      resources: {
        label: "Music Resources",
        description: "Clear cached music files, lyrics and other resources"
      },
      lyrics: {
        label: "Lyrics Resources",
        description: "Clear cached lyrics resources"
      }
    },
    restart: "Restart",
    restartDesc: "Restart application",
    messages: {
      clearSuccess: "Cache cleared successfully, some settings will take effect after restart",
      diskCacheClearSuccess: "Disk cache cleaned",
      diskCacheClearFailed: "Failed to clean disk cache",
      diskCacheStatsLoadFailed: "Failed to load cache status",
      switchDirectorySuccess: "Cache directory switched, old cache is kept",
      switchDirectoryFailed: "Failed to switch cache directory",
      switchDirectoryMigrated: "Cache directory switched, migrated {count} cache files",
      switchDirectoryDestroyed: "Cache directory switched, destroyed {count} old cache files"
    }
  },
  about: {
    version: "Version",
    checkUpdate: "Check for Updates",
    checking: "Checking...",
    latest: "Already latest version",
    hasUpdate: "New version available",
    gotoUpdate: "Go to Update",
    manualUpdate: "Manual Update",
    gotoGithub: "Go to Github",
    author: "Author",
    authorDesc: "algerkong Give a star🌟",
    messages: {
      checkError: "Failed to check for updates, please try again later"
    }
  },
  validation: {
    selectProxyProtocol: "Please select proxy protocol",
    proxyHost: "Please enter proxy host",
    portNumber: "Please enter a valid port number (1-65535)"
  },
  lyricSettings: {
    title: "Lyric Settings",
    tabs: {
      display: "Display",
      interface: "Interface",
      typography: "Typography",
      background: "Background",
      mobile: "Mobile"
    },
    pureMode: "Pure Mode",
    hideCover: "Hide Cover",
    centerDisplay: "Center Display",
    showTranslation: "Show Translation",
    hideLyrics: "Hide Lyrics",
    hidePlayBar: "Hide Play Bar",
    hideMiniPlayBar: "Hide Mini Play Bar",
    showMiniPlayBar: "Show Mini Play Bar",
    backgroundTheme: "Background Theme",
    themeOptions: {
      default: "Default",
      light: "Light",
      dark: "Dark"
    },
    fontSize: "Font Size",
    fontSizeMarks: {
      small: "Small",
      medium: "Medium",
      large: "Large"
    },
    fontWeight: "Font Weight",
    fontWeightMarks: {
      thin: "Thin",
      normal: "Normal",
      bold: "Bold"
    },
    letterSpacing: "Letter Spacing",
    letterSpacingMarks: {
      compact: "Compact",
      default: "Default",
      loose: "Loose"
    },
    lineHeight: "Line Height",
    lineHeightMarks: {
      compact: "Compact",
      default: "Default",
      loose: "Loose"
    },
    contentWidth: "Content Width",
    mobileLayout: "Mobile Layout",
    layoutOptions: {
      default: "Default",
      ios: "iOS Style",
      android: "Android Style"
    },
    mobileCoverStyle: "Cover Style",
    coverOptions: {
      record: "Record",
      square: "Square",
      full: "Full Screen"
    },
    lyricLines: "Lyric Lines",
    mobileUnavailable: "This setting is only available on mobile devices",
    // Background settings
    background: {
      useCustomBackground: "Use Custom Background",
      backgroundMode: "Background Mode",
      modeOptions: {
        solid: "Solid",
        gradient: "Gradient",
        image: "Image",
        css: "CSS"
      },
      solidColor: "Select Color",
      presetColors: "Preset Colors",
      customColor: "Custom Color",
      gradientEditor: "Gradient Editor",
      gradientColors: "Gradient Colors",
      gradientDirection: "Gradient Direction",
      directionOptions: {
        toBottom: "Top to Bottom",
        toRight: "Left to Right",
        toBottomRight: "Top Left to Bottom Right",
        angle45: "45 Degrees",
        toTop: "Bottom to Top",
        toLeft: "Right to Left"
      },
      addColor: "Add Color",
      removeColor: "Remove Color",
      imageUpload: "Upload Image",
      imagePreview: "Image Preview",
      clearImage: "Clear Image",
      imageBlur: "Blur",
      imageBrightness: "Brightness",
      customCss: "Custom CSS Style",
      customCssPlaceholder: "Enter CSS style, e.g.: background: linear-gradient(...)",
      customCssHelp: "Supports any CSS background property",
      reset: "Reset to Default",
      fileSizeLimit: "Image size limit: 20MB",
      invalidImageFormat: "Invalid image format",
      imageTooLarge: "Image too large, please select an image smaller than 20MB"
    }
  },
  translationEngine: "Lyric Translation Engine",
  translationEngineOptions: {
    none: "Off",
    opencc: "OpenCC Traditionalize"
  },
  themeColor: {
    title: "Lyric Theme Color",
    presetColors: "Preset Colors",
    customColor: "Custom Color",
    preview: "Preview",
    previewText: "Lyric Effect",
    colorNames: {
      "spotify-green": "Spotify Green",
      "apple-blue": "Apple Blue",
      "youtube-red": "YouTube Red",
      orange: "Vibrant Orange",
      purple: "Mystic Purple",
      pink: "Cherry Pink"
    },
    tooltips: {
      openColorPicker: "Open Color Picker",
      closeColorPicker: "Close Color Picker"
    },
    placeholder: "#1db954"
  },
  shortcutSettings: {
    title: "Shortcut Settings",
    shortcut: "Shortcut",
    shortcutDesc: "Customize global shortcuts",
    summaryReady: "Shortcut configuration is ready to save",
    summaryRecording: "Recording a new shortcut combination",
    summaryBlocked: "Fix conflicts or invalid entries before saving",
    platformHintMac: "On macOS, CommandOrControl is displayed as Cmd",
    platformHintWindows: "On Windows, CommandOrControl is displayed as Ctrl",
    platformHintLinux: "On Linux, CommandOrControl is displayed as Ctrl",
    platformHintGeneric: "CommandOrControl is adapted per operating system",
    enabledCount: "Enabled",
    recordingTip: "Click a shortcut field, press combination. Esc cancels, Delete disables",
    shortcutConflict: "Shortcut Conflict",
    inputPlaceholder: "Click to input shortcut",
    clickToRecord: "Click then press a shortcut",
    recording: "Recording...",
    resetShortcuts: "Reset",
    restoreSingle: "Restore",
    disableAll: "Disable All",
    enableAll: "Enable All",
    groups: {
      playback: "Playback",
      sound: "Volume & Favorite",
      window: "Window"
    },
    togglePlay: "Play/Pause",
    togglePlayDesc: "Toggle current playback state",
    prevPlay: "Previous",
    prevPlayDesc: "Play the previous track",
    nextPlay: "Next",
    nextPlayDesc: "Play the next track",
    volumeUp: "Volume Up",
    volumeUpDesc: "Increase player volume",
    volumeDown: "Volume Down",
    volumeDownDesc: "Decrease player volume",
    toggleFavorite: "Favorite/Unfavorite",
    toggleFavoriteDesc: "Favorite or unfavorite current track",
    toggleWindow: "Show/Hide Window",
    toggleWindowDesc: "Quickly show or hide the main window",
    scopeGlobal: "Global",
    scopeApp: "App Only",
    enabled: "Enabled",
    disabled: "Disabled",
    issueInvalid: "Invalid combo",
    issueReserved: "System reserved",
    registrationWarningTitle: "These shortcuts could not be registered",
    registrationOccupied: "Occupied by system or another app",
    registrationInvalid: "Invalid shortcut format",
    messages: {
      resetSuccess: "Shortcuts reset successfully, please save",
      conflict: "Shortcut conflict, please reset",
      saveSuccess: "Shortcuts saved successfully",
      saveError: "Failed to save shortcuts",
      saveValidationError: "Shortcut validation failed, please review and try again",
      partialRegistered: "Saved, but some global shortcuts were not registered",
      cancelEdit: "Edit cancelled",
      clearToDisable: "Shortcut disabled",
      invalidShortcut: "Invalid shortcut, please use a valid combination",
      disableAll: "All shortcuts disabled, please save to apply",
      enableAll: "All shortcuts enabled, please save to apply"
    }
  },
  remoteControl: {
    title: "Remote Control",
    enable: "Enable Remote Control",
    port: "Port",
    allowedIps: "Allowed IPs",
    addIp: "Add IP",
    emptyListHint: "Empty list means allow all IPs",
    saveSuccess: "Remote control settings saved",
    accessInfo: "Remote control access address:"
  },
  cookie: {
    title: "Cookie Settings",
    description: "Please enter NetEase Cloud Music Cookie:",
    placeholder: "Please paste the complete Cookie...",
    help: {
      format: 'Cookie usually starts with "MUSIC_U="',
      source: "Can be obtained from browser developer tools network requests",
      storage: "Cookie will be automatically saved to local storage after setting"
    },
    action: {
      save: "Save Cookie",
      paste: "Paste",
      clear: "Clear"
    },
    validation: {
      required: "Please enter Cookie",
      format: "Cookie format may be incorrect, please check if it contains MUSIC_U"
    },
    message: {
      saveSuccess: "Cookie saved successfully",
      saveError: "Failed to save Cookie",
      pasteSuccess: "Pasted successfully",
      pasteError: "Paste failed, please copy manually"
    },
    info: {
      length: "Current length: {length} characters"
    }
  }
};
const __vite_glob_0_12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: settings$4
}, Symbol.toStringTag, { value: "Module" }));
const songItem$4 = {
  menu: {
    play: "Play",
    playNext: "Play Next",
    download: "Download",
    downloadLyric: "Download Lyrics",
    addToPlaylist: "Add to Playlist",
    favorite: "Like",
    unfavorite: "Unlike",
    removeFromPlaylist: "Remove from Playlist",
    dislike: "Dislike",
    undislike: "Undislike"
  },
  message: {
    downloading: "Downloading, please wait...",
    downloadFailed: "Download failed",
    downloadQueued: "Added to download queue",
    addedToNextPlay: "Added to play next",
    getUrlFailed: "Failed to get music download URL, please check if logged in",
    noLyric: "No lyrics available for this song",
    lyricDownloaded: "Lyrics downloaded successfully",
    lyricDownloadFailed: "Failed to download lyrics"
  },
  dialog: {
    dislike: {
      title: "Dislike",
      content: "Are you sure you want to dislike this song?",
      positiveText: "Dislike",
      negativeText: "Cancel"
    }
  }
};
const __vite_glob_0_13 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: songItem$4
}, Symbol.toStringTag, { value: "Module" }));
const user$4 = {
  profile: {
    followers: "Followers",
    following: "Following",
    level: "Level"
  },
  playlist: {
    created: "Created Playlists",
    mine: "Mine",
    trackCount: "{count} tracks",
    playCount: "Played {count} times"
  },
  tabs: {
    created: "Created",
    favorite: "Favorite",
    album: "Album"
  },
  ranking: {
    title: "Listening History",
    playCount: "{count} times"
  },
  follow: {
    title: "Follow List",
    viewPlaylist: "View Playlist",
    noFollowings: "No Followings",
    loadMore: "Load More",
    noSignature: "This guy is lazy, nothing left",
    userFollowsTitle: "'s Followings",
    myFollowsTitle: "My Followings"
  },
  follower: {
    title: "Follower List",
    noFollowers: "No Followers",
    loadMore: "Load More",
    userFollowersTitle: "'s Followers",
    myFollowersTitle: "My Followers"
  },
  detail: {
    playlists: "Playlists",
    records: "Listening History",
    noPlaylists: "No Playlists",
    noRecords: "No Listening History",
    artist: "Artist",
    noSignature: "This guy is lazy, nothing left",
    invalidUserId: "Invalid User ID",
    noRecordPermission: "{name} doesn't let you see your listening history"
  },
  message: {
    loadFailed: "Failed to load user page",
    deleteSuccess: "Successfully deleted",
    deleteFailed: "Failed to delete"
  }
};
const __vite_glob_0_14 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: user$4
}, Symbol.toStringTag, { value: "Module" }));
const artist$3 = {
  hotSongs: "人気楽曲",
  albums: "アルバム",
  description: "アーティスト紹介"
};
const __vite_glob_0_15 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: artist$3
}, Symbol.toStringTag, { value: "Module" }));
const common$4 = {
  play: "再生",
  next: "次の曲",
  previous: "前の曲",
  volume: "音量",
  settings: "設定",
  search: "検索",
  loading: "読み込み中...",
  loadingMore: "さらに読み込み中...",
  alipay: "Alipay",
  wechat: "WeChat Pay",
  on: "オン",
  off: "オフ",
  show: "表示",
  hide: "非表示",
  confirm: "確認",
  cancel: "キャンセル",
  clear: "クリア",
  configure: "設定",
  open: "開く",
  modify: "変更",
  success: "操作成功",
  error: "操作失敗",
  warning: "警告",
  info: "お知らせ",
  save: "保存",
  delete: "削除",
  refresh: "更新",
  retry: "再試行",
  reset: "リセット",
  loadFailed: "読み込みに失敗しました",
  noData: "データがありません",
  back: "戻る",
  copySuccess: "クリップボードにコピーしました",
  copyFailed: "コピーに失敗しました",
  validation: {
    required: "この項目は必須です",
    invalidInput: "無効な入力です",
    selectRequired: "オプションを選択してください",
    numberRange: "{min}から{max}の間の数値を入力してください"
  },
  viewMore: "もっと見る",
  noMore: "これ以上ありません",
  selectAll: "全選択",
  playAll: "すべて再生",
  expand: "展開",
  collapse: "折りたたみ",
  songCount: "{count}曲",
  language: "言語",
  today: "今日",
  yesterday: "昨日",
  tray: {
    show: "表示",
    quit: "終了",
    playPause: "再生/一時停止",
    prev: "前の曲",
    next: "次の曲",
    pause: "一時停止",
    play: "再生",
    favorite: "お気に入り"
  }
};
const __vite_glob_0_16 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: common$4
}, Symbol.toStringTag, { value: "Module" }));
const comp$3 = {
  more: "もっと見る",
  homeListItem: {
    loading: "読み込み中..."
  },
  installApp: {
    description: "アプリをインストールして、より良い体験を",
    noPrompt: "今後表示しない",
    install: "今すぐインストール",
    cancel: "後でインストール",
    download: "ダウンロード",
    downloadFailed: "ダウンロード失敗",
    downloadComplete: "ダウンロード完了",
    downloadProblem: "ダウンロードに問題がありますか？",
    downloadProblemLinkText: "最新版をダウンロード"
  },
  playlistDrawer: {
    title: "プレイリストに追加",
    createPlaylist: "新しいプレイリストを作成",
    cancelCreate: "作成をキャンセル",
    create: "作成",
    playlistName: "プレイリスト名",
    privatePlaylist: "プライベートプレイリスト",
    publicPlaylist: "パブリックプレイリスト",
    createSuccess: "プレイリストの作成に成功しました",
    createFailed: "プレイリストの作成に失敗しました",
    addSuccess: "楽曲の追加に成功しました",
    addFailed: "楽曲の追加に失敗しました",
    private: "プライベート",
    public: "パブリック",
    count: "曲",
    loginFirst: "まずログインしてください",
    getPlaylistFailed: "プレイリストの取得に失敗しました",
    inputPlaylistName: "プレイリスト名を入力してください"
  },
  update: {
    title: "新しいバージョンが見つかりました",
    currentVersion: "現在のバージョン",
    cancel: "後で更新",
    checking: "更新を確認中...",
    prepareDownload: "ダウンロード準備中...",
    downloading: "ダウンロード中...",
    readyToInstall: "更新パッケージのダウンロードが完了しました。今すぐインストールできます",
    nowUpdate: "今すぐ更新",
    downloadFailed: "ダウンロードに失敗しました。再試行するか手動でダウンロードしてください",
    startFailed: "ダウンロードの開始に失敗しました。再試行するか手動でダウンロードしてください",
    autoUpdateFailed: "自動更新に失敗しました",
    openOfficialSite: "公式サイトから更新",
    manualFallbackHint: "自動更新に失敗した場合は、公式リリースページから最新版をダウンロードできます。",
    noDownloadUrl: "現在のシステムに適したインストールパッケージが見つかりません。手動でダウンロードしてください",
    installConfirmTitle: "更新をインストール",
    installConfirmContent: "アプリを閉じて更新をインストールしますか？",
    manualInstallTip: "アプリを閉じた後にインストーラーが正常に起動しない場合は、ダウンロードフォルダでファイルを見つけて手動で開いてください。",
    yesInstall: "今すぐインストール",
    noThanks: "後でインストール",
    fileLocation: "ファイルの場所",
    copy: "パスをコピー",
    copySuccess: "パスをクリップボードにコピーしました",
    copyFailed: "コピーに失敗しました",
    backgroundDownload: "バックグラウンドダウンロード"
  },
  disclaimer: {
    title: "使用上の注意",
    warning: "このアプリは開発テスト版であり、機能が不完全で、多くの問題やバグが存在する可能性があります。学習と交流のみを目的としています。",
    item1: "このアプリは個人の学習、研究、技術交流のみを目的としています。商業目的で使用しないでください。",
    item2: "ダウンロード後24時間以内に削除してください。長期使用を希望される場合は、正規の音楽サービスをサポートしてください。",
    item3: "このアプリを使用することで、関連するリスクを理解し、負担するものとします。開発者は一切の損失に対して責任を負いません。",
    agree: "以上の内容を読み、同意します",
    disagree: "同意せずに終了"
  },
  donate: {
    title: "開発者を支援",
    subtitle: "皆様のサポートが私の原動力です",
    tip: "寄付は完全に任意です。寄付しなくてもすべての機能を通常通り使用できます。ご理解とご支援に感謝します！",
    wechat: "WeChat",
    alipay: "Alipay",
    wechatQR: "WeChat 受取コード",
    alipayQR: "Alipay 受取コード",
    scanTip: "スマートフォンのアプリで上記のQRコードをスキャンして寄付してください",
    enterApp: "アプリに入る",
    noForce: "寄付は強制ではありません。クリックして入れます"
  },
  coffee: {
    title: "コーヒーをおごる",
    alipay: "Alipay",
    wechat: "WeChat Pay",
    alipayQR: "Alipay QRコード",
    wechatQR: "WeChat QRコード",
    coffeeDesc: "一杯のコーヒー、一つのサポート",
    coffeeDescLinkText: "もっと見る",
    groupText: "微信公众号：AlgerMusic",
    messages: {
      copySuccess: "クリップボードにコピーしました"
    },
    donateList: "コーヒーをおごる"
  },
  playlistType: {
    title: "プレイリストカテゴリ",
    showAll: "すべて表示",
    hide: "一部を非表示"
  },
  recommendAlbum: {
    title: "最新アルバム"
  },
  recommendSinger: {
    title: "毎日のおすすめ",
    songlist: "毎日のおすすめリスト"
  },
  recommendSonglist: {
    title: "今週の人気音楽",
    empty: "おすすめのプレイリストがありません"
  },
  dailyRecommend: {
    title: "毎日のおすすめ",
    badge: "おすすめ",
    empty: "おすすめの曲がありません",
    intelligenceHint: "インテリジェンスモードをオンにして、もっと好きな音楽を見つけましょう"
  },
  recommendMV: {
    title: "おすすめMV"
  },
  newAlbum: {
    title: "アルバム",
    empty: "新しいアルバムがありません"
  },
  recommendNewMusic: {
    title: "新曲速報"
  },
  privateContent: {
    title: "独占配信"
  },
  djProgram: {
    title: "おすすめラジオ"
  },
  homeHero: {
    dailyRecommend: "毎日のおすすめ",
    songs: "曲",
    playNow: "今すぐ再生",
    intelligenceMode: "インテリジェンスモード",
    intelligenceModeOn: "再生中",
    intelligenceModeDesc: "スマート推薦を開始",
    intelligenceModeActiveDesc: "あなたの好みに基づくスマート推薦",
    startIntelligence: "開始",
    stopIntelligence: "停止",
    playing: "再生中",
    toplistDesc: "トレンド",
    mvDesc: "ミュージックビデオ",
    playlistDesc: "厳選プレイリスト",
    personalFm: "パーソナルFM",
    discoverMusic: "新しい音楽を発見",
    personalFmDesc: "あなたの好みに基づいて",
    recentPlays: "最近再生した曲",
    viewAll: "すべて表示",
    followedArtists: "フォロー中",
    newSongs: "曲の新曲",
    fromFollowedArtists: "フォロー中のアーティストから",
    recommendNewMusic: "おすすめ新曲",
    newSongExpress: "新曲速報",
    discoverNewReleases: "最新リリースを見つけよう",
    hotPlaylists: "人気プレイリスト",
    hotArtists: "人気アーティスト",
    hotArtistsTitle: "人気アーティスト",
    hotArtistsDesc: "今最も人気のあるアーティスト",
    fmTrash: "嫌い",
    fmNext: "次へ",
    quickNav: {
      myFavorite: "お気に入り",
      playHistory: "再生履歴",
      myProfile: "マイページ",
      toplist: "ランキング"
    }
  },
  searchBar: {
    login: "ログイン",
    toLogin: "ログインへ",
    logout: "ログアウト",
    set: "設定",
    theme: "テーマ",
    restart: "再起動",
    refresh: "更新",
    currentVersion: "現在のバージョン",
    searchPlaceholder: "何かを検索してみましょう...",
    zoom: "ページズーム",
    zoom100: "標準ズーム100%",
    resetZoom: "クリックしてズームをリセット",
    zoomDefault: "標準ズーム",
    tabPlaylist: "プレイリスト",
    tabMv: "MV",
    tabCharts: "チャート",
    cancelSearch: "キャンセル",
    intelligenceMode: "心動モード",
    exitIntelligence: "心動モードを終了"
  },
  titleBar: {
    closeTitle: "閉じる方法を選択してください",
    minimizeToTray: "トレイに最小化",
    exitApp: "アプリを終了",
    rememberChoice: "選択を記憶する",
    closeApp: "アプリを閉じる"
  },
  userPlayList: {
    title: "{name}のよく聞く音楽"
  },
  musicList: {
    searchSongs: "楽曲を検索",
    noSearchResults: "関連する楽曲が見つかりませんでした",
    switchToNormal: "デフォルトレイアウトに切り替え",
    switchToCompact: "コンパクトレイアウトに切り替え",
    playAll: "すべて再生",
    collect: "お気に入り",
    collectSuccess: "お気に入りに追加しました",
    cancelCollectSuccess: "お気に入りから削除しました",
    operationFailed: "操作に失敗しました",
    cancelCollect: "お気に入りから削除",
    addToPlaylist: "プレイリストに追加",
    addToPlaylistSuccess: "プレイリストに追加しました",
    songsAlreadyInPlaylist: "楽曲は既にプレイリストに存在します",
    locateCurrent: "再生中の曲を表示",
    historyRecommend: "履歴の日次推薦",
    fetchDatesFailed: "日付リストの取得に失敗しました",
    fetchSongsFailed: "楽曲リストの取得に失敗しました",
    noSongs: "楽曲がありません"
  },
  playlist: {
    import: {
      button: "プレイリストインポート",
      title: "プレイリストインポート",
      description: "メタデータ/テキスト/リンクの3つの方法でプレイリストをインポートできます",
      linkTab: "リンクインポート",
      textTab: "テキストインポート",
      localTab: "メタデータインポート",
      linkPlaceholder: "プレイリストのリンクを入力してください（1行に1つ）",
      textPlaceholder: "楽曲情報を入力してください。形式：楽曲名 アーティスト名",
      localPlaceholder: "JSON形式の楽曲メタデータを入力してください",
      linkTips: "サポートされているリンクソース：",
      linkTip1: "プレイリストをWeChat/Weibo/QQでシェアした後、リンクをコピー",
      linkTip2: "プレイリスト/個人ページのリンクを直接コピー",
      linkTip3: "記事のリンクを直接コピー",
      textTips: "楽曲情報を入力してください（1行に1曲）",
      textFormat: "形式：楽曲名 アーティスト名",
      localTips: "楽曲メタデータを追加してください",
      localFormat: "形式例：",
      songNamePlaceholder: "楽曲名",
      artistNamePlaceholder: "アーティスト名",
      albumNamePlaceholder: "アルバム名",
      addSongButton: "楽曲を追加",
      addLinkButton: "リンクを追加",
      options: "オプション",
      importToStarPlaylist: "お気に入りの音楽にインポート",
      playlistNamePlaceholder: "プレイリスト名を入力してください",
      importButton: "インポート開始",
      emptyLinkWarning: "プレイリストのリンクを入力してください",
      emptyTextWarning: "楽曲情報を入力してください",
      emptyLocalWarning: "楽曲メタデータを入力してください",
      invalidJsonFormat: "JSON形式が正しくありません",
      importSuccess: "インポートタスクの作成に成功しました",
      importFailed: "インポートに失敗しました",
      importStatus: "インポート状況",
      refresh: "更新",
      taskId: "タスクID",
      status: "ステータス",
      successCount: "成功数",
      failReason: "失敗理由",
      unknownError: "不明なエラー",
      statusPending: "処理待ち",
      statusProcessing: "処理中",
      statusSuccess: "インポート成功",
      statusFailed: "インポート失敗",
      statusUnknown: "不明なステータス",
      taskList: "タスクリスト",
      taskListTitle: "インポートタスクリスト",
      action: "操作",
      select: "選択",
      fetchTaskListFailed: "タスクリストの取得に失敗しました",
      noTasks: "インポートタスクがありません",
      clearTasks: "タスクをクリア",
      clearTasksConfirmTitle: "クリア確認",
      clearTasksConfirmContent: "すべてのインポートタスク記録をクリアしますか？この操作は元に戻せません。",
      confirm: "確認",
      cancel: "キャンセル",
      clearTasksSuccess: "タスクリストをクリアしました",
      clearTasksFailed: "タスクリストのクリアに失敗しました"
    }
  },
  settings: "設定",
  user: "ユーザー",
  toplist: "ランキング",
  history: "お気に入り履歴",
  list: "プレイリスト",
  mv: "MV",
  home: "ホーム",
  search: "検索",
  album: "アルバム",
  localMusic: "ローカル音楽",
  pages: {
    toplist: {
      desc: "最も権威ある音楽チャート、今一番ホットな音楽を発見"
    },
    mv: {
      desc: "素晴らしい動画コンテンツを探索",
      loadingMore: "もっと読み込み中...",
      noMore: "— すべて読み込みました —",
      area: {
        all: "すべて",
        mainland: "中国大陸",
        hktw: "香港・台湾",
        western: "欧米",
        japan: "日本",
        korea: "韓国"
      }
    },
    list: {
      desc: "もっと素敵なプレイリストを発見",
      dailyRecommend: "デイリーおすすめ"
    },
    search: {
      desc: "今最もホットな検索トレンドを探索"
    },
    album: {
      area: {
        all: "すべて",
        chinese: "中華圏",
        western: "欧米",
        korea: "韓国",
        japan: "日本"
      }
    }
  }
};
const __vite_glob_0_17 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: comp$3
}, Symbol.toStringTag, { value: "Module" }));
const donation$3 = {
  description: "あなたの寄付は開発・保守作業をサポートするために使用され、サーバー保守、ドメイン更新などが含まれます。",
  message: "メッセージを残す際は、メールアドレスやGitHubユーザー名を記載してください。",
  refresh: "リストを更新",
  toDonateList: "コーヒーをおごる",
  noMessage: "メッセージがありません",
  title: "寄付リスト"
};
const __vite_glob_0_18 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: donation$3
}, Symbol.toStringTag, { value: "Module" }));
const download$3 = {
  title: "ダウンロード管理",
  localMusic: "ローカル音楽",
  count: "合計{count}曲",
  clearAll: "記録をクリア",
  settings: "設定",
  tabs: {
    downloading: "ダウンロード中",
    downloaded: "ダウンロード済み"
  },
  empty: {
    noTasks: "ダウンロードタスクがありません",
    noDownloaded: "ダウンロード済みの楽曲がありません",
    noDownloadedHint: "好きな曲をダウンロードしましょう"
  },
  progress: {
    total: "全体の進行状況: {progress}%"
  },
  status: {
    downloading: "ダウンロード中",
    completed: "完了",
    failed: "失敗",
    unknown: "不明"
  },
  artist: {
    unknown: "不明なアーティスト"
  },
  delete: {
    title: "削除確認",
    message: "楽曲「{filename}」を削除しますか？この操作は元に戻せません。",
    confirm: "削除確認",
    cancel: "キャンセル",
    success: "削除成功",
    failed: "削除失敗",
    fileNotFound: "ファイルが存在しないか移動されました。記録から削除しました",
    recordRemoved: "ファイルの削除に失敗しましたが、記録から削除しました"
  },
  clear: {
    title: "ダウンロード記録をクリア",
    message: "すべてのダウンロード記録をクリアしますか？この操作はダウンロード済みの音楽ファイルを削除しませんが、すべての記録をクリアします。",
    confirm: "クリア確認",
    cancel: "キャンセル",
    success: "ダウンロード記録をクリアしました",
    failed: "ダウンロード記録のクリアに失敗しました"
  },
  message: {
    downloadComplete: "{filename}のダウンロードが完了しました",
    downloadFailed: "{filename}のダウンロードに失敗しました: {error}"
  },
  loading: "読み込み中...",
  playStarted: "再生開始: {name}",
  playFailed: "再生失敗: {name}",
  path: {
    copy: "パスをコピー",
    copied: "パスをクリップボードにコピーしました",
    copyFailed: "パスのコピーに失敗しました"
  },
  settingsPanel: {
    title: "ダウンロード設定",
    path: "ダウンロード場所",
    pathDesc: "音楽ファイルのダウンロード保存場所を設定",
    pathPlaceholder: "ダウンロードパスを選択してください",
    noPathSelected: "まずダウンロードパスを選択してください",
    select: "フォルダを選択",
    open: "フォルダを開く",
    saveLyric: "歌詞ファイルを個別に保存",
    saveLyricDesc: "楽曲ダウンロード時に .lrc 歌詞ファイルも一緒に保存します",
    fileFormat: "ファイル名形式",
    fileFormatDesc: "音楽ダウンロード時のファイル命名形式を設定",
    customFormat: "カスタム形式",
    separator: "区切り文字",
    separators: {
      dash: "スペース-スペース",
      underscore: "アンダースコア",
      space: "スペース"
    },
    dragToArrange: "ドラッグで並び替えまたは矢印ボタンで順序を調整：",
    formatVariables: "使用可能な変数",
    preview: "プレビュー効果：",
    saveSuccess: "ダウンロード設定を保存しました",
    presets: {
      songArtist: "楽曲名 - アーティスト名",
      artistSong: "アーティスト名 - 楽曲名",
      songOnly: "楽曲名のみ"
    },
    components: {
      songName: "楽曲名",
      artistName: "アーティスト名",
      albumName: "アルバム名"
    }
  }
};
const __vite_glob_0_19 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: download$3
}, Symbol.toStringTag, { value: "Module" }));
const favorite$3 = {
  title: "お気に入り",
  count: "合計{count}曲",
  batchDownload: "一括ダウンロード",
  download: "ダウンロード ({count})",
  emptyTip: "まだお気に入りの楽曲がありません",
  downloadSuccess: "ダウンロード完了",
  downloadFailed: "ダウンロード失敗",
  downloading: "ダウンロード中です。しばらくお待ちください...",
  selectSongsFirst: "まずダウンロードする楽曲を選択してください",
  descending: "降順",
  ascending: "昇順"
};
const __vite_glob_0_20 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: favorite$3
}, Symbol.toStringTag, { value: "Module" }));
const history$3 = {
  title: "再生履歴",
  heatmapTitle: "ヒートマップ",
  playCount: "{count}",
  getHistoryFailed: "履歴の取得に失敗しました",
  tabs: {
    all: "すべての記録",
    local: "ローカル記録",
    cloud: "クラウド記録"
  },
  categoryTabs: {
    songs: "楽曲",
    playlists: "プレイリスト",
    albums: "アルバム",
    podcasts: "ポッドキャスト"
  },
  podcastTabs: {
    episodes: "エピソード",
    radios: "ラジオ"
  },
  noDescription: "説明なし",
  noData: "記録なし",
  getCloudRecordFailed: "クラウド記録の取得に失敗しました",
  needLogin: "cookieを使用してログインしてクラウド記録を表示できます",
  merging: "記録を統合中...",
  heatmap: {
    title: "再生ヒートマップ",
    loading: "データを読み込み中...",
    unit: "回再生",
    footerText: "ホバーして詳細を表示",
    playCount: "{count} 回再生",
    topSongs: "その日の人気曲",
    times: "回",
    totalPlays: "総再生回数",
    activeDays: "アクティブ日数",
    noData: "再生記録がありません",
    colorTheme: "カラーテーマ",
    colors: {
      green: "グリーン",
      blue: "ブルー",
      orange: "オレンジ",
      purple: "パープル",
      red: "レッド"
    },
    mostPlayedSong: "最も再生された曲",
    mostActiveDay: "最もアクティブな日",
    latestNightSong: "深夜に再生した曲"
  }
};
const __vite_glob_0_21 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: history$3
}, Symbol.toStringTag, { value: "Module" }));
const localMusic$3 = {
  title: "ローカル音楽",
  scanFolder: "フォルダをスキャン",
  removeFolder: "フォルダを削除",
  scanning: "スキャン中...",
  scanComplete: "スキャン完了",
  playAll: "すべて再生",
  search: "ローカル音楽を検索",
  emptyState: "ローカル音楽がありません。フォルダを選択してスキャンしてください。",
  fileNotFound: "ファイルが見つからないか、移動されました",
  rescan: "再スキャン",
  songCount: "{count} 曲"
};
const __vite_glob_0_22 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: localMusic$3
}, Symbol.toStringTag, { value: "Module" }));
const login$3 = {
  title: {
    qr: "QRコードログイン",
    phone: "電話番号ログイン",
    cookie: "Cookieログイン",
    uid: "UIDログイン"
  },
  qrTip: "NetEase Cloudアプリでログイン",
  phoneTip: "NetEase Cloudアカウントでログイン",
  tokenTip: "有効なNetEase Cloud MusicのCookieを入力してログイン",
  uidTip: "ユーザーIDを入力してクイックログイン",
  placeholder: {
    phone: "電話番号",
    password: "パスワード",
    cookie: "NetEase Cloud MusicのCookie（token）を入力してください",
    uid: "ユーザーID（UID）を入力してください"
  },
  button: {
    login: "ログイン",
    switchToQr: "QRコードログイン",
    switchToPhone: "電話番号ログイン",
    switchToToken: "Cookieログインを使用",
    switchToUid: "UIDログイン",
    backToQr: "QRコードログインに戻る",
    cookieLogin: "Cookieログイン",
    autoGetCookie: "Cookie自動取得",
    refresh: "クリックしてリフレッシュ",
    refreshing: "リフレッシュ中...",
    refreshQr: "QRコードをリフレッシュ"
  },
  message: {
    loginSuccess: "ログイン成功",
    tokenLoginSuccess: "Cookieログイン成功",
    uidLoginSuccess: "UIDログイン成功",
    loadError: "ログイン情報の読み込み中にエラーが発生しました",
    qrCheckError: "QRコードの状態確認中にエラーが発生しました",
    tokenRequired: "Cookieを入力してください",
    tokenInvalid: "Cookieが無効です。確認して再試行してください",
    uidRequired: "ユーザーIDを入力してください",
    uidInvalid: "ユーザーIDが無効またはユーザーが存在しません",
    uidLoginFailed: "UIDログインに失敗しました。ユーザーIDが正しいか確認してください",
    autoGetCookieSuccess: "Cookie自動取得成功",
    autoGetCookieFailed: "Cookie自動取得失敗",
    autoGetCookieTip: "NetEase Cloud Musicのログインページを開きます。ログイン完了後、ウィンドウを閉じてください",
    loginFailed: "ログイン失敗",
    phoneRequired: "電話番号を入力してください",
    passwordRequired: "パスワードを入力してください",
    phoneLoginFailed: "電話番号でのログインに失敗しました。電話番号とパスワードが正しいか確認してください",
    qrCheckFailed: "QRコードの状態確認に失敗しました。リフレッシュして再試行してください",
    qrLoading: "QRコードを読み込み中...",
    qrExpired: "QRコードの期限が切れました。クリックしてリフレッシュしてください",
    qrExpiredShort: "QRコード期限切れ",
    qrExpiredWarning: "QRコードの期限が切れました。クリックして新しいQRコードを取得してください",
    qrScanned: "QRコードがスキャンされました。スマートフォンでログインを確認してください",
    qrScannedShort: "スキャン済み",
    qrScannedInfo: "QRコードがスキャンされました。スマートフォンでログインを確認してください",
    qrConfirmed: "ログイン成功、リダイレクト中...",
    qrGenerating: "QRコードを生成中..."
  },
  qrTitle: "NetEase Cloud Music QRコードログイン",
  uidWarning: "注意：UIDログインはユーザーの公開情報を表示するためのみ使用でき、ログイン権限が必要な機能にはアクセスできません。"
};
const __vite_glob_0_23 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: login$3
}, Symbol.toStringTag, { value: "Module" }));
const player$3 = {
  nowPlaying: "再生中",
  playlist: "プレイリスト",
  lyrics: "歌詞",
  previous: "前へ",
  play: "再生",
  pause: "一時停止",
  next: "次へ",
  volumeUp: "音量を上げる",
  volumeDown: "音量を下げる",
  mute: "ミュート",
  unmute: "ミュート解除",
  songNum: "楽曲総数：{num}",
  addCorrection: "{num}秒早める",
  subtractCorrection: "{num}秒遅らせる",
  playFailed: "現在の楽曲の再生に失敗しました。次の曲を再生します",
  parseFailedPlayNext: "楽曲の解析に失敗しました。次の曲を再生します",
  consecutiveFailsError: "再生エラーが発生しました。ネットワークの問題または無効な音源の可能性があります。プレイリストを切り替えるか、後でもう一度お試しください",
  playMode: {
    sequence: "順次再生",
    loop: "リピート再生",
    random: "ランダム再生"
  },
  fullscreen: {
    enter: "フルスクリーン",
    exit: "フルスクリーン終了"
  },
  close: "閉じる",
  modeHint: {
    single: "リピート再生",
    list: "自動で次の曲を再生"
  },
  lrc: {
    noLrc: "歌詞がありません。お楽しみください",
    noAutoScroll: "本歌詞は自動スクロールをサポートしていません"
  },
  reparse: {
    title: "解析音源を選択",
    desc: "音源をクリックして直接解析します。次回この楽曲を再生する際は選択した音源を使用します",
    success: "再解析成功",
    failed: "再解析失敗",
    warning: "音源を選択してください",
    bilibiliNotSupported: "Bilibili動画は再解析をサポートしていません",
    processing: "解析中...",
    clear: "カスタム音源をクリア",
    customApiFailed: "カスタムAPIの解析に失敗しました。内蔵音源を試しています...",
    customApiError: "カスタムAPIのリクエストでエラーが発生しました。内蔵音源を試しています..."
  },
  playBar: {
    expand: "歌詞を展開",
    collapse: "歌詞を折りたたみ",
    like: "いいね",
    lyric: "歌詞",
    noSongPlaying: "再生中の楽曲がありません",
    eq: "イコライザー",
    playList: "プレイリスト",
    reparse: "再解析",
    playMode: {
      sequence: "順次再生",
      loop: "ループ再生",
      random: "ランダム再生"
    },
    play: "再生開始",
    pause: "再生一時停止",
    prev: "前の曲",
    next: "次の曲",
    volume: "音量",
    favorite: "{name}をお気に入りに追加しました",
    unFavorite: "{name}をお気に入りから削除しました",
    miniPlayBar: "ミニ再生バー",
    playbackSpeed: "再生速度",
    advancedControls: "その他の設定",
    intelligenceMode: {
      title: "インテリジェンスモード",
      needCookieLogin: "Cookie方式でログインしてからインテリジェンスモードを使用してください",
      noFavoritePlaylist: "「お気に入りの音楽」プレイリストが見つかりません",
      noLikedSongs: "まだ「いいね」した楽曲がありません",
      loading: "インテリジェンスモードを読み込み中",
      success: "{count} 曲を読み込みました",
      failed: "インテリジェンスモードのリスト取得に失敗しました",
      error: "インテリジェンスモードの再生でエラーが発生しました"
    }
  },
  eq: {
    title: "イコライザー",
    reset: "リセット",
    on: "オン",
    off: "オフ",
    bass: "低音",
    midrange: "中音",
    treble: "高音",
    presets: {
      flat: "フラット",
      pop: "ポップ",
      rock: "ロック",
      classical: "クラシック",
      jazz: "ジャズ",
      electronic: "エレクトロニック",
      hiphop: "ヒップホップ",
      rb: "R&B",
      metal: "メタル",
      vocal: "ボーカル",
      dance: "ダンス",
      acoustic: "アコースティック",
      custom: "カスタム"
    }
  },
  // プレイヤー設定
  settings: {
    title: "再生設定",
    playbackSpeed: "再生速度"
  },
  // タイマー機能関連
  sleepTimer: {
    title: "スリープタイマー",
    cancel: "タイマーをキャンセル",
    timeMode: "時間で停止",
    songsMode: "楽曲数で停止",
    playlistEnd: "プレイリスト終了後に停止",
    afterPlaylist: "プレイリスト終了後に停止",
    activeUntilEnd: "リスト終了まで再生",
    minutes: "分",
    hours: "時間",
    songs: "曲",
    set: "設定",
    timerSetSuccess: "{minutes}分後に停止するよう設定しました",
    songsSetSuccess: "{songs}曲再生後に停止するよう設定しました",
    playlistEndSetSuccess: "プレイリスト終了後に停止するよう設定しました",
    timerCancelled: "スリープタイマーをキャンセルしました",
    timerEnded: "スリープタイマーが作動しました",
    playbackStopped: "音楽再生を停止しました",
    minutesRemaining: "残り{minutes}分",
    songsRemaining: "残り{count}曲"
  },
  playList: {
    clearAll: "プレイリストをクリア",
    alreadyEmpty: "プレイリストは既に空です",
    cleared: "プレイリストをクリアしました",
    empty: "プレイリストが空です",
    clearConfirmTitle: "プレイリストをクリア",
    clearConfirmContent: "これによりプレイリスト内のすべての楽曲がクリアされ、現在の再生が停止されます。続行しますか？"
  }
};
const __vite_glob_0_24 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: player$3
}, Symbol.toStringTag, { value: "Module" }));
const podcast$3 = {
  podcast: "ポッドキャスト",
  mySubscriptions: "購読中",
  discover: "発見",
  categories: "カテゴリー",
  todayPerfered: "今日のおすすめ",
  recommended: "おすすめ",
  hotRanking: "人気",
  newRanking: "新着",
  subscribeCount: "購読者",
  programCount: "エピソード",
  subscribe: "購読",
  subscribed: "購読中",
  unsubscribe: "購読解除",
  unsubscribed: "購読を解除しました",
  subscribeSuccess: "購読しました",
  unsubscribeFailed: "購読解除に失敗しました",
  subscribeFailed: "購読に失敗しました",
  radioDetail: "ラジオ詳細",
  programList: "エピソード一覧",
  playProgram: "再生",
  recentPlayed: "最近再生",
  listeners: "リスナー",
  noSubscriptions: "購読なし",
  goDiscover: "ポッドキャストを探す",
  searchPodcast: "ポッドキャスト検索",
  category: "カテゴリー",
  all: "すべて",
  dj: "パーソナリティ",
  episodes: "話",
  playAll: "すべて再生",
  popularCategories: "人気カテゴリー",
  allCategories: "すべてのカテゴリー",
  categoryRadios: "カテゴリーラジオ",
  exploreCategoryRadios: "もっと素晴らしいラジオを探す",
  hotRadios: "人気ラジオ",
  noCategoryRadios: "このカテゴリーにはラジオがありません",
  searchPlaceholder: "ポッドキャスト、エピソードを検索...",
  searchResults: "検索結果"
};
const __vite_glob_0_25 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: podcast$3
}, Symbol.toStringTag, { value: "Module" }));
const search$3 = {
  title: {
    hotSearch: "人気検索リスト",
    searchList: "検索リスト",
    searchHistory: "検索履歴"
  },
  button: {
    clear: "クリア",
    back: "戻る",
    playAll: "リストを再生"
  },
  loading: {
    more: "読み込み中...",
    failed: "検索に失敗しました",
    searching: "検索中..."
  },
  noMore: "これ以上ありません",
  error: {
    searchFailed: "検索に失敗しました"
  },
  search: {
    single: "楽曲",
    album: "アルバム",
    playlist: "プレイリスト",
    mv: "MV",
    djradio: "ラジオ",
    bilibili: "Bilibili"
  },
  history: "検索履歴",
  hot: "人気検索",
  suggestions: "検索候補"
};
const __vite_glob_0_26 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: search$3
}, Symbol.toStringTag, { value: "Module" }));
const settings$3 = {
  theme: "テーマ",
  language: "言語",
  regard: "について",
  logout: "ログアウト",
  sections: {
    basic: "基本設定",
    playback: "再生設定",
    application: "アプリケーション設定",
    network: "ネットワーク設定",
    system: "システム管理",
    donation: "寄付サポート",
    about: "について"
  },
  basic: {
    themeMode: "テーマモード",
    themeModeDesc: "ライト/ダークテーマの切り替え",
    autoTheme: "システムに従う",
    manualTheme: "手動切り替え",
    language: "言語設定",
    languageDesc: "表示言語を切り替え",
    tokenManagement: "Cookie管理",
    tokenManagementDesc: "NetEase Cloud MusicログインCookieを管理",
    tokenStatus: "現在のCookieステータス",
    tokenSet: "設定済み",
    tokenNotSet: "未設定",
    setToken: "Cookieを設定",
    modifyToken: "Cookieを変更",
    clearToken: "Cookieをクリア",
    font: "フォント設定",
    fontDesc: "フォントを選択します。前に配置されたフォントが優先されます",
    fontScope: {
      global: "グローバル",
      lyric: "歌詞のみ"
    },
    animation: "アニメーション速度",
    animationDesc: "アニメーションを有効にするかどうか",
    animationSpeed: {
      slow: "非常に遅い",
      normal: "通常",
      fast: "非常に速い"
    },
    fontPreview: {
      title: "フォントプレビュー",
      chinese: "中国語",
      english: "English",
      japanese: "日本語",
      korean: "韓国語",
      chineseText: "静夜思 床前明月光 疑是地上霜",
      englishText: "The quick brown fox jumps over the lazy dog",
      japaneseText: "あいうえお かきくけこ さしすせそ",
      koreanText: "가나다라마 바사아자차 카타파하"
    },
    gpuAcceleration: "GPUアクセラレーション",
    gpuAccelerationDesc: "ハードウェアアクセラレーションを有効または無効にします。レンダリングパフォーマンスを向上させますが、GPU負荷が増える可能性があります",
    gpuAccelerationRestart: "GPUアクセラレーション設定の変更はアプリの再起動後に有効になります",
    gpuAccelerationChangeSuccess: "GPUアクセラレーション設定を更新しました。アプリの再起動後に有効になります",
    gpuAccelerationChangeError: "GPUアクセラレーション設定の更新に失敗しました",
    tabletMode: "タブレットモード",
    tabletModeDesc: "タブレットモードを有効にすると、モバイルデバイスでPCスタイルのインターフェースを使用できます"
  },
  playback: {
    quality: "音質設定",
    qualityDesc: "音楽再生の音質を選択（NetEase Cloud VIP）",
    qualityOptions: {
      standard: "標準",
      higher: "高音質",
      exhigh: "超高音質",
      lossless: "ロスレス",
      hires: "Hi-Res",
      jyeffect: "HD サラウンド",
      sky: "イマーシブサラウンド",
      dolby: "Dolby Atmos",
      jymaster: "超高解像度マスター"
    },
    musicSources: "音源設定",
    musicSourcesDesc: "音楽解析に使用する音源プラットフォームを選択",
    musicSourcesWarning: "少なくとも1つの音源プラットフォームを選択する必要があります",
    musicUnblockEnable: "音楽解析を有効にする",
    musicUnblockEnableDesc: "有効にすると、再生できない音楽の解析を試みます",
    configureMusicSources: "音源を設定",
    selectedMusicSources: "選択された音源：",
    noMusicSources: "音源が選択されていません",
    gdmusicInfo: "GD音楽台は複数のプラットフォーム音源を自動解析し、最適な結果を自動選択できます",
    autoPlay: "自動再生",
    autoPlayDesc: "アプリを再起動した際に自動的に再生を継続するかどうか",
    audioDevice: "オーディオ出力デバイス",
    audioDeviceDesc: "スピーカー、ヘッドホン、Bluetoothデバイスなどの出力先を選択",
    testAudio: "テスト",
    selectAudioDevice: "出力デバイスを選択",
    showStatusBar: "ステータスバーコントロール機能を表示するかどうか",
    showStatusBarContent: "Macのステータスバーに音楽コントロール機能を表示できます（再起動後に有効）",
    fallbackParser: "代替解析サービス (GD音楽台)",
    fallbackParserDesc: "「GD音楽台」にチェックが入っていて、通常の音源で再生できない場合、このサービスが使用されます。",
    parserGD: "GD 音楽台 (内蔵)",
    parserCustom: "カスタム API",
    sourceLabels: {
      migu: "Migu",
      kugou: "Kugou",
      kuwo: "Kuwo",
      pyncmd: "NetEase (内蔵)",
      qq: "QQ Music",
      joox: "JOOX",
      bilibili: "Bilibili",
      gdmusic: "GD 音楽台",
      lxMusic: "LX Music",
      custom: "カスタム API"
    },
    customApi: {
      sectionTitle: "カスタム API 設定",
      enableHint: "カスタム API を有効にするには、まずカスタム API をインポートする必要があります。",
      importConfig: "JSON設定をインポート",
      currentSource: "現在の音源",
      notImported: "カスタム音源はまだインポートされていません。",
      importSuccess: "音源のインポートに成功しました: {name}",
      importFailed: "インポートに失敗しました: {message}",
      status: {
        imported: "カスタム音源インポート済み",
        notImported: "未インポート"
      }
    },
    lxMusic: {
      tabs: {
        sources: "音源選択",
        lxMusic: "落雪音源",
        customApi: "カスタムAPI"
      },
      scripts: {
        title: "インポート済みのスクリプト",
        importLocal: "ローカルインポート",
        importOnline: "オンラインインポート",
        urlPlaceholder: "落雪音源スクリプトのURLを入力",
        importBtn: "インポート",
        empty: "インポート済みの落雪音源はありません",
        notConfigured: "未設定（落雪音源タブで設定してください）",
        importHint: "互換性のあるカスタムAPIプラグインをインポートして音源を拡張します",
        noScriptWarning: "先に落雪音源スクリプトをインポートしてください",
        noSelectionWarning: "先に落雪音源を選択してください",
        notFound: "音源が存在しません",
        switched: "音源を切り替えました: {name}",
        deleted: "音源を削除しました: {name}",
        enterUrl: "スクリプトURLを入力してください",
        invalidUrl: "無効なURL形式",
        invalidScript: "無効な落雪音源スクリプトです（globalThis.lxが見つかりません）",
        nameRequired: "名前を空にすることはできません",
        renameSuccess: "名前を変更しました"
      }
    }
  },
  application: {
    closeAction: "閉じる動作",
    closeActionDesc: "ウィンドウを閉じる際の動作を選択",
    closeOptions: {
      ask: "毎回確認",
      minimize: "トレイに最小化",
      close: "直接終了"
    },
    shortcut: "ショートカット設定",
    shortcutDesc: "グローバルショートカットをカスタマイズ",
    download: "ダウンロード管理",
    downloadDesc: "ダウンロードリストボタンを常に表示するかどうか",
    unlimitedDownload: "無制限ダウンロード",
    unlimitedDownloadDesc: "有効にすると音楽を無制限でダウンロードします（ダウンロード失敗の可能性があります）。デフォルトは300曲制限",
    downloadPath: "ダウンロードディレクトリ",
    downloadPathDesc: "音楽ファイルのダウンロード場所を選択",
    remoteControl: "リモートコントロール",
    remoteControlDesc: "リモートコントロール機能を設定"
  },
  network: {
    apiPort: "音楽APIポート",
    apiPortDesc: "変更後はアプリの再起動が必要です",
    proxy: "プロキシ設定",
    proxyDesc: "音楽にアクセスできない場合はプロキシを有効にできます",
    proxyHost: "プロキシアドレス",
    proxyHostPlaceholder: "プロキシアドレスを入力してください",
    proxyPort: "プロキシポート",
    proxyPortPlaceholder: "プロキシポートを入力してください",
    realIP: "realIP設定",
    realIPDesc: "制限により、このプロジェクトは海外での使用が制限されます。realIPパラメータを使用して国内IPを渡すことで解決できます",
    messages: {
      proxySuccess: "プロキシ設定を保存しました。アプリ再起動後に有効になります",
      proxyError: "入力が正しいかどうか確認してください",
      realIPSuccess: "実IPアドレス設定を保存しました",
      realIPError: "有効なIPアドレスを入力してください"
    }
  },
  system: {
    cache: "キャッシュ管理",
    cacheDesc: "キャッシュをクリア",
    diskCache: "ディスクキャッシュ",
    diskCacheDesc: "再生した音楽と歌詞をローカルディスクへ保存し、再生速度を向上します",
    cacheDirectory: "キャッシュディレクトリ",
    cacheDirectoryDesc: "音楽・歌詞キャッシュの保存先を指定",
    selectDirectory: "ディレクトリ選択",
    openDirectory: "ディレクトリを開く",
    cacheMaxSize: "キャッシュ上限",
    cacheMaxSizeDesc: "上限に達すると古いキャッシュを自動削除します",
    cleanupPolicy: "クリーンアップポリシー",
    cleanupPolicyDesc: "キャッシュ上限到達時の自動削除ルール",
    cleanupPolicyOptions: {
      lru: "最近未使用優先",
      fifo: "先入れ先出し"
    },
    cacheStatus: "キャッシュ状態",
    cacheStatusDesc: "使用量 {used} / 上限 {limit}",
    cacheStatusDetail: "音楽 {musicCount} 曲、歌詞 {lyricCount} 曲",
    manageDiskCache: "手動キャッシュクリア",
    manageDiskCacheDesc: "種類ごとにキャッシュを削除",
    clearMusicCache: "音楽キャッシュを削除",
    clearLyricCache: "歌詞キャッシュを削除",
    clearAllCache: "すべて削除",
    switchDirectoryMigrateTitle: "既存キャッシュを検出",
    switchDirectoryMigrateContent: "旧ディレクトリのキャッシュを新ディレクトリへ移行しますか？",
    switchDirectoryMigrateConfirm: "移行する",
    switchDirectoryDestroyTitle: "旧キャッシュを削除",
    switchDirectoryDestroyContent: "移行しない場合、旧ディレクトリのキャッシュを削除しますか？",
    switchDirectoryDestroyConfirm: "削除する",
    switchDirectoryKeepOld: "旧キャッシュを保持",
    cacheClearTitle: "クリアするキャッシュタイプを選択してください：",
    cacheTypes: {
      history: {
        label: "再生履歴",
        description: "再生した楽曲の記録をクリア"
      },
      favorite: {
        label: "お気に入り記録",
        description: "ローカルのお気に入り楽曲記録をクリア（クラウドのお気に入りには影響しません）"
      },
      user: {
        label: "ユーザーデータ",
        description: "ログイン情報とユーザー関連データをクリア"
      },
      settings: {
        label: "アプリ設定",
        description: "アプリのすべてのカスタム設定をクリア"
      },
      downloads: {
        label: "ダウンロード記録",
        description: "ダウンロード履歴をクリア（ダウンロード済みファイルは削除されません）"
      },
      resources: {
        label: "音楽リソース",
        description: "読み込み済みの音楽ファイル、歌詞などのリソースキャッシュをクリア"
      },
      lyrics: {
        label: "歌詞リソース",
        description: "読み込み済みの歌詞リソースキャッシュをクリア"
      }
    },
    restart: "再起動",
    restartDesc: "アプリを再起動",
    messages: {
      clearSuccess: "クリア成功。一部の設定は再起動後に有効になります",
      diskCacheClearSuccess: "ディスクキャッシュを削除しました",
      diskCacheClearFailed: "ディスクキャッシュの削除に失敗しました",
      diskCacheStatsLoadFailed: "キャッシュ状態の取得に失敗しました",
      switchDirectorySuccess: "キャッシュディレクトリを切り替えました（旧キャッシュは保持）",
      switchDirectoryFailed: "キャッシュディレクトリの切り替えに失敗しました",
      switchDirectoryMigrated: "キャッシュディレクトリを切り替え、{count} 件を移行しました",
      switchDirectoryDestroyed: "キャッシュディレクトリを切り替え、旧キャッシュ {count} 件を削除しました"
    }
  },
  about: {
    version: "バージョン",
    checkUpdate: "更新を確認",
    checking: "確認中...",
    latest: "現在最新バージョンです",
    hasUpdate: "新しいバージョンが見つかりました",
    gotoUpdate: "更新へ",
    manualUpdate: "手動更新",
    gotoGithub: "Githubへ",
    author: "作者",
    authorDesc: "algerkong スターを付けてください🌟",
    messages: {
      checkError: "更新確認に失敗しました。後でもう一度お試しください"
    }
  },
  validation: {
    selectProxyProtocol: "プロキシプロトコルを選択してください",
    proxyHost: "プロキシアドレスを入力してください",
    portNumber: "有効なポート番号を入力してください（1-65535）"
  },
  lyricSettings: {
    title: "歌詞設定",
    tabs: {
      display: "表示",
      interface: "インターフェース",
      typography: "テキスト",
      background: "背景",
      mobile: "モバイル"
    },
    pureMode: "ピュアモード",
    hideCover: "カバーを非表示",
    centerDisplay: "中央表示",
    showTranslation: "翻訳を表示",
    hideLyrics: "歌詞を非表示",
    hidePlayBar: "再生バーを非表示",
    hideMiniPlayBar: "ミニ再生バーを非表示",
    showMiniPlayBar: "ミニ再生バーを表示",
    backgroundTheme: "背景テーマ",
    themeOptions: {
      default: "デフォルト",
      light: "ライト",
      dark: "ダーク"
    },
    fontSize: "フォントサイズ",
    fontSizeMarks: {
      small: "小",
      medium: "中",
      large: "大"
    },
    fontWeight: "フォントの太さ",
    fontWeightMarks: {
      thin: "細い",
      normal: "通常",
      bold: "太い"
    },
    letterSpacing: "文字間隔",
    letterSpacingMarks: {
      compact: "コンパクト",
      default: "デフォルト",
      loose: "ゆったり"
    },
    lineHeight: "行の高さ",
    lineHeightMarks: {
      compact: "コンパクト",
      default: "デフォルト",
      loose: "ゆったり"
    },
    contentWidth: "コンテンツ幅",
    mobileLayout: "モバイルレイアウト",
    layoutOptions: {
      default: "デフォルト",
      ios: "iOSスタイル",
      android: "Androidスタイル"
    },
    mobileCoverStyle: "カバースタイル",
    coverOptions: {
      record: "レコード",
      square: "正方形",
      full: "フルスクリーン"
    },
    lyricLines: "歌詞行数",
    mobileUnavailable: "この設定はモバイルでのみ利用可能です",
    // 背景設定
    background: {
      useCustomBackground: "カスタム背景を使用",
      backgroundMode: "背景モード",
      modeOptions: {
        solid: "単色",
        gradient: "グラデーション",
        image: "画像",
        css: "CSS"
      },
      solidColor: "色を選択",
      presetColors: "プリセットカラー",
      customColor: "カスタムカラー",
      gradientEditor: "グラデーションエディター",
      gradientColors: "グラデーションカラー",
      gradientDirection: "グラデーション方向",
      directionOptions: {
        toBottom: "上から下",
        toRight: "左から右",
        toBottomRight: "左上から右下",
        angle45: "45度",
        toTop: "下から上",
        toLeft: "右から左"
      },
      addColor: "色を追加",
      removeColor: "色を削除",
      imageUpload: "画像をアップロード",
      imagePreview: "画像プレビュー",
      clearImage: "画像をクリア",
      imageBlur: "ぼかし",
      imageBrightness: "明るさ",
      customCss: "カスタム CSS スタイル",
      customCssPlaceholder: "CSSスタイルを入力、例: background: linear-gradient(...)",
      customCssHelp: "任意のCSS background プロパティをサポート",
      reset: "デフォルトにリセット",
      fileSizeLimit: "画像サイズ制限: 20MB",
      invalidImageFormat: "無効な画像形式",
      imageTooLarge: "画像が大きすぎます。20MB未満の画像を選択してください"
    }
  },
  translationEngine: "歌詞翻訳エンジン",
  translationEngineOptions: {
    none: "オフ",
    opencc: "OpenCC 繁体字化"
  },
  themeColor: {
    title: "歌詞テーマカラー",
    presetColors: "プリセットカラー",
    customColor: "カスタムカラー",
    preview: "プレビュー効果",
    previewText: "歌詞効果",
    colorNames: {
      "spotify-green": "Spotify グリーン",
      "apple-blue": "Apple ブルー",
      "youtube-red": "YouTube レッド",
      orange: "バイタルオレンジ",
      purple: "ミステリアスパープル",
      pink: "サクラピンク"
    },
    tooltips: {
      openColorPicker: "カラーパレットを開く",
      closeColorPicker: "カラーパレットを閉じる"
    },
    placeholder: "#1db954"
  },
  shortcutSettings: {
    title: "ショートカット設定",
    shortcut: "ショートカット",
    shortcutDesc: "ショートカットをカスタマイズ",
    summaryReady: "ショートカット設定は保存可能です",
    summaryRecording: "新しいショートカットを記録中です",
    summaryBlocked: "競合または無効な項目を修正してください",
    platformHintMac: "macOS では CommandOrControl は Cmd と表示されます",
    platformHintWindows: "Windows では CommandOrControl は Ctrl と表示されます",
    platformHintLinux: "Linux では CommandOrControl は Ctrl と表示されます",
    platformHintGeneric: "CommandOrControl はOSに応じて自動変換されます",
    enabledCount: "有効",
    recordingTip: "欄をクリックしてキー入力。Escでキャンセル、Deleteで無効化",
    shortcutConflict: "ショートカットの競合",
    inputPlaceholder: "クリックしてショートカットを入力",
    clickToRecord: "クリックしてキーを入力",
    recording: "記録中...",
    resetShortcuts: "デフォルトに戻す",
    restoreSingle: "復元",
    disableAll: "すべて無効",
    enableAll: "すべて有効",
    groups: {
      playback: "再生操作",
      sound: "音量とお気に入り",
      window: "ウィンドウ"
    },
    togglePlay: "再生/一時停止",
    togglePlayDesc: "現在の再生状態を切り替えます",
    prevPlay: "前の曲",
    prevPlayDesc: "前の曲に切り替えます",
    nextPlay: "次の曲",
    nextPlayDesc: "次の曲に切り替えます",
    volumeUp: "音量を上げる",
    volumeUpDesc: "プレイヤー音量を上げます",
    volumeDown: "音量を下げる",
    volumeDownDesc: "プレイヤー音量を下げます",
    toggleFavorite: "お気に入り/お気に入り解除",
    toggleFavoriteDesc: "現在の曲をお気に入り切り替えします",
    toggleWindow: "ウィンドウ表示/非表示",
    toggleWindowDesc: "メインウィンドウを表示/非表示にします",
    scopeGlobal: "グローバル",
    scopeApp: "アプリ内",
    enabled: "有効",
    disabled: "無効",
    issueInvalid: "無効な組み合わせ",
    issueReserved: "システム予約",
    registrationWarningTitle: "以下のショートカットは登録できませんでした",
    registrationOccupied: "システムまたは他アプリで使用中",
    registrationInvalid: "ショートカット形式が無効",
    messages: {
      resetSuccess: "デフォルトのショートカットに戻しました。保存を忘れずに",
      conflict: "競合するショートカットがあります。再設定してください",
      saveSuccess: "ショートカット設定を保存しました",
      saveError: "ショートカットの保存に失敗しました。再試行してください",
      saveValidationError: "ショートカット検証に失敗しました。内容を確認してください",
      partialRegistered: "保存しましたが、一部のグローバルショートカットは登録されませんでした",
      cancelEdit: "変更をキャンセルしました",
      clearToDisable: "このショートカットを無効にしました",
      invalidShortcut: "無効なショートカットです。有効な組み合わせを入力してください",
      disableAll: "すべてのショートカットを無効にしました。保存を忘れずに",
      enableAll: "すべてのショートカットを有効にしました。保存を忘れずに"
    }
  },
  remoteControl: {
    title: "リモートコントロール",
    enable: "リモートコントロールを有効にする",
    port: "サービスポート",
    allowedIps: "許可されたIPアドレス",
    addIp: "IPを追加",
    emptyListHint: "空のリストはすべてのIPアクセスを許可することを意味します",
    saveSuccess: "リモートコントロール設定を保存しました",
    accessInfo: "リモートコントロールアクセスアドレス:"
  },
  cookie: {
    title: "Cookie設定",
    description: "NetEase Cloud MusicのCookieを入力してください：",
    placeholder: "完全なCookieを貼り付けてください...",
    help: {
      format: "Cookieは通常「MUSIC_U=」で始まります",
      source: "ブラウザの開発者ツールのネットワークリクエストから取得できます",
      storage: "Cookie設定後、自動的にローカルストレージに保存されます"
    },
    action: {
      save: "Cookieを保存",
      paste: "貼り付け",
      clear: "クリア"
    },
    validation: {
      required: "Cookieを入力してください",
      format: "Cookie形式が正しくない可能性があります。MUSIC_Uが含まれているか確認してください"
    },
    message: {
      saveSuccess: "Cookieの保存に成功しました",
      saveError: "Cookieの保存に失敗しました",
      pasteSuccess: "貼り付けに成功しました",
      pasteError: "貼り付けに失敗しました。手動でコピーしてください"
    },
    info: {
      length: "現在の長さ：{length} 文字"
    }
  }
};
const __vite_glob_0_27 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: settings$3
}, Symbol.toStringTag, { value: "Module" }));
const songItem$3 = {
  menu: {
    play: "再生",
    playNext: "次に再生",
    download: "楽曲をダウンロード",
    downloadLyric: "歌詞をダウンロード",
    addToPlaylist: "プレイリストに追加",
    favorite: "いいね",
    unfavorite: "いいね解除",
    removeFromPlaylist: "プレイリストから削除",
    dislike: "嫌い",
    undislike: "嫌い解除"
  },
  message: {
    downloading: "ダウンロード中です。しばらくお待ちください...",
    downloadFailed: "ダウンロードに失敗しました",
    downloadQueued: "ダウンロードキューに追加しました",
    addedToNextPlay: "次の再生に追加しました",
    getUrlFailed: "音楽ダウンロードアドレスの取得に失敗しました。ログインしているか確認してください",
    noLyric: "この楽曲には歌詞がありません",
    lyricDownloaded: "歌詞のダウンロードが完了しました",
    lyricDownloadFailed: "歌詞のダウンロードに失敗しました"
  },
  dialog: {
    dislike: {
      title: "お知らせ！",
      content: "この楽曲を嫌いにしますか？再度アクセスすると毎日のおすすめから除外されます。",
      positiveText: "嫌い",
      negativeText: "キャンセル"
    }
  }
};
const __vite_glob_0_28 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: songItem$3
}, Symbol.toStringTag, { value: "Module" }));
const user$3 = {
  profile: {
    followers: "フォロワー",
    following: "フォロー中",
    level: "レベル"
  },
  playlist: {
    created: "作成したプレイリスト",
    mine: "私が作成した",
    trackCount: "{count}曲",
    playCount: "{count}回再生"
  },
  tabs: {
    created: "作成",
    favorite: "お気に入り",
    album: "アルバム"
  },
  ranking: {
    title: "聴取ランキング",
    playCount: "{count}回"
  },
  follow: {
    title: "フォローリスト",
    viewPlaylist: "プレイリストを見る",
    noFollowings: "フォローがありません",
    loadMore: "さらに読み込み",
    noSignature: "この人は怠け者で、何も残していません",
    userFollowsTitle: "のフォロー",
    myFollowsTitle: "私のフォロー"
  },
  follower: {
    title: "フォロワーリスト",
    noFollowers: "フォロワーがいません",
    loadMore: "さらに読み込み",
    userFollowersTitle: "のフォロワー",
    myFollowersTitle: "私のフォロワー"
  },
  detail: {
    playlists: "プレイリスト",
    records: "聴取ランキング",
    noPlaylists: "プレイリストがありません",
    noRecords: "聴取記録がありません",
    artist: "アーティスト",
    noSignature: "この人は怠け者で、何も残していません",
    invalidUserId: "無効なユーザーID",
    noRecordPermission: "{name}は聴取ランキングを見せてくれません"
  },
  message: {
    loadFailed: "ユーザーページの読み込みに失敗しました",
    deleteSuccess: "削除成功",
    deleteFailed: "削除失敗"
  }
};
const __vite_glob_0_29 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: user$3
}, Symbol.toStringTag, { value: "Module" }));
const artist$2 = {
  hotSongs: "인기 곡",
  albums: "앨범",
  description: "아티스트 소개"
};
const __vite_glob_0_30 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: artist$2
}, Symbol.toStringTag, { value: "Module" }));
const common$3 = {
  play: "재생",
  next: "다음 곡",
  previous: "이전 곡",
  volume: "볼륨",
  settings: "설정",
  search: "검색",
  loading: "로딩 중...",
  loadingMore: "더 불러오기...",
  alipay: "알리페이",
  wechat: "위챗 페이",
  on: "켜기",
  off: "끄기",
  show: "표시",
  hide: "숨기기",
  confirm: "확인",
  cancel: "취소",
  clear: "비우기",
  configure: "구성",
  open: "열기",
  modify: "수정",
  success: "작업 성공",
  error: "작업 실패",
  warning: "경고",
  info: "알림",
  save: "저장",
  delete: "삭제",
  refresh: "새로고침",
  retry: "다시 시도",
  reset: "재설정",
  loadFailed: "로드 실패",
  noData: "데이터 없음",
  back: "뒤로",
  copySuccess: "클립보드에 복사됨",
  copyFailed: "복사 실패",
  validation: {
    required: "이 항목은 필수입니다",
    invalidInput: "잘못된 입력",
    selectRequired: "옵션을 선택해주세요",
    numberRange: "{min}에서 {max} 사이의 숫자를 입력해주세요"
  },
  viewMore: "더 보기",
  noMore: "더 이상 없음",
  selectAll: "전체 선택",
  playAll: "모두 재생",
  expand: "펼치기",
  collapse: "접기",
  songCount: "{count}곡",
  language: "언어",
  today: "오늘",
  yesterday: "어제",
  tray: {
    show: "표시",
    quit: "종료",
    playPause: "재생/일시정지",
    prev: "이전 곡",
    next: "다음 곡",
    pause: "일시정지",
    play: "재생",
    favorite: "즐겨찾기"
  }
};
const __vite_glob_0_31 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: common$3
}, Symbol.toStringTag, { value: "Module" }));
const comp$2 = {
  more: "더 보기",
  homeListItem: {
    loading: "로딩 중..."
  },
  installApp: {
    description: "앱을 설치하여 더 나은 경험을 얻으세요",
    noPrompt: "다시 묻지 않기",
    install: "지금 설치",
    cancel: "나중에 설치",
    download: "다운로드",
    downloadFailed: "다운로드 실패",
    downloadComplete: "다운로드 완료",
    downloadProblem: "다운로드에 문제가 있나요?",
    downloadProblemLinkText: "최신 버전 다운로드"
  },
  playlistDrawer: {
    title: "플레이리스트에 추가",
    createPlaylist: "새 플레이리스트 만들기",
    cancelCreate: "만들기 취소",
    create: "만들기",
    playlistName: "플레이리스트 이름",
    privatePlaylist: "비공개 플레이리스트",
    publicPlaylist: "공개 플레이리스트",
    createSuccess: "플레이리스트 생성 성공",
    createFailed: "플레이리스트 생성 실패",
    addSuccess: "곡 추가 성공",
    addFailed: "곡 추가 실패",
    private: "비공개",
    public: "공개",
    count: "곡",
    loginFirst: "먼저 로그인해주세요",
    getPlaylistFailed: "플레이리스트 가져오기 실패",
    inputPlaylistName: "플레이리스트 이름을 입력해주세요"
  },
  update: {
    title: "새 버전 발견",
    currentVersion: "현재 버전",
    cancel: "나중에 업데이트",
    checking: "업데이트 확인 중...",
    prepareDownload: "다운로드 준비 중...",
    downloading: "다운로드 중...",
    readyToInstall: "업데이트 패키지 다운로드가 완료되었습니다. 지금 설치할 수 있습니다",
    nowUpdate: "지금 업데이트",
    downloadFailed: "다운로드 실패, 다시 시도하거나 수동으로 다운로드해주세요",
    startFailed: "다운로드 시작 실패, 다시 시도하거나 수동으로 다운로드해주세요",
    autoUpdateFailed: "자동 업데이트에 실패했습니다",
    openOfficialSite: "공식 페이지에서 업데이트",
    manualFallbackHint: "자동 업데이트에 실패하면 공식 릴리스 페이지에서 최신 버전을 다운로드할 수 있습니다.",
    noDownloadUrl: "현재 시스템에 적합한 설치 패키지를 찾을 수 없습니다. 수동으로 다운로드해주세요",
    installConfirmTitle: "업데이트 설치",
    installConfirmContent: "앱을 닫고 업데이트를 설치하시겠습니까?",
    manualInstallTip: "앱을 닫은 후 설치 프로그램이 정상적으로 나타나지 않으면 다운로드 폴더에서 파일을 찾아 수동으로 열어주세요.",
    yesInstall: "지금 설치",
    noThanks: "나중에 설치",
    fileLocation: "파일 위치",
    copy: "경로 복사",
    copySuccess: "경로가 클립보드에 복사됨",
    copyFailed: "복사 실패",
    backgroundDownload: "백그라운드 다운로드"
  },
  disclaimer: {
    title: "이용 안내",
    warning: "본 앱은 개발 테스트 버전으로 기능이 아직 미흡하며, 다수의 문제와 버그가 존재할 수 있습니다. 학습 및 교류 목적으로만 사용하십시오.",
    item1: "본 앱은 개인의 학습, 연구 및 기술 교류 목적으로만 사용되며, 상업적 용도로 사용하지 마십시오.",
    item2: "다운로드 후 24시간 이내에 삭제해 주십시오. 장기 사용을 원하시면 정품 음악 서비스를 이용해 주십시오.",
    item3: "본 앱을 사용함으로써 관련 위험을 이해하고 감수하는 것으로 간주합니다. 개발자는 어떠한 손실에 대해서도 책임을 지지 않습니다.",
    agree: "숙지하였으며 이에 동의합니다",
    disagree: "동의하지 않음 및 정지"
  },
  donate: {
    title: "개발자 지원",
    subtitle: "여러분의 지원이 저의 원동력입니다",
    tip: "후원은 완전히 자율적입니다. 후원하지 않더라도 모든 기능을 정상적으로 사용할 수 있습니다. 이해와 지원에 감사드립니다!",
    wechat: "WeChat",
    alipay: "Alipay",
    wechatQR: "WeChat 결제 코드",
    alipayQR: "Alipay 결제 코드",
    scanTip: "휴대전화로 위 QR 코드를 스캔하여 후원해 주세요",
    enterApp: "앱 시작하기",
    noForce: "후원은 강제가 아닙니다. 클릭하여 시작할 수 있습니다"
  },
  coffee: {
    title: "커피 한 잔 사주세요",
    alipay: "알리페이",
    wechat: "위챗 페이",
    alipayQR: "알리페이 결제 QR코드",
    wechatQR: "위챗 결제 QR코드",
    coffeeDesc: "커피 한 잔, 하나의 지원",
    coffeeDescLinkText: "더 보기",
    groupText: "微信公众号：AlgerMusic",
    messages: {
      copySuccess: "클립보드에 복사됨"
    },
    donateList: "커피 한 잔 사주세요"
  },
  playlistType: {
    title: "플레이리스트 분류",
    showAll: "모두 표시",
    hide: "일부 숨기기"
  },
  recommendAlbum: {
    title: "최신 앨범"
  },
  recommendSinger: {
    title: "일일 추천",
    songlist: "일일 추천 목록"
  },
  recommendSonglist: {
    title: "이번 주 인기 음악",
    empty: "추천 플레이리스트가 없습니다"
  },
  dailyRecommend: {
    title: "일일 추천",
    badge: "추천",
    empty: "추천 곡이 없습니다",
    intelligenceHint: "하트 모드를 켜서 더 좋아하는 음악을 발견하세요"
  },
  recommendMV: {
    title: "추천 MV"
  },
  newAlbum: {
    title: "앨범",
    empty: "새 앨범이 없습니다"
  },
  recommendNewMusic: {
    title: "신곡 속보"
  },
  privateContent: {
    title: "독점 콘텐츠"
  },
  djProgram: {
    title: "추천 라디오"
  },
  homeHero: {
    dailyRecommend: "일일 추천",
    songs: "곡",
    playNow: "지금 재생",
    intelligenceMode: "하트 모드",
    intelligenceModeOn: "재생 중",
    intelligenceModeDesc: "스마트 추천 시작",
    intelligenceModeActiveDesc: "취향에 맞는 스마트 추천",
    startIntelligence: "시작",
    stopIntelligence: "중지",
    playing: "재생 중",
    toplistDesc: "인기 차트",
    mvDesc: "뮤직비디오",
    playlistDesc: "엄선된 플레이리스트",
    personalFm: "개인 FM",
    discoverMusic: "새로운 음악 발견",
    personalFmDesc: "취향에 맞춘 추천",
    recentPlays: "최근 재생",
    viewAll: "전체 보기",
    followedArtists: "팔로우 아티스트",
    newSongs: "곡의 신곡",
    fromFollowedArtists: "팔로우한 아티스트의 신곡",
    recommendNewMusic: "추천 신곡",
    newSongExpress: "신곡 속보",
    discoverNewReleases: "최신 발매 곡을 발견하세요",
    hotPlaylists: "인기 플레이리스트",
    hotArtists: "인기 아티스트",
    hotArtistsTitle: "인기 아티스트",
    hotArtistsDesc: "지금 가장 인기 있는 아티스트",
    fmTrash: "싫어요",
    fmNext: "다음",
    quickNav: {
      myFavorite: "내 즐겨찾기",
      playHistory: "재생 기록",
      myProfile: "내 프로필",
      toplist: "순위"
    }
  },
  searchBar: {
    login: "로그인",
    toLogin: "로그인하기",
    logout: "로그아웃",
    set: "설정",
    theme: "테마",
    restart: "재시작",
    refresh: "새로고침",
    currentVersion: "현재 버전",
    searchPlaceholder: "검색해보세요...",
    zoom: "페이지 확대/축소",
    zoom100: "표준 확대/축소 100%",
    resetZoom: "클릭하여 확대/축소 재설정",
    zoomDefault: "표준 확대/축소",
    tabPlaylist: "플레이리스트",
    tabMv: "MV",
    tabCharts: "차트",
    cancelSearch: "취소",
    intelligenceMode: "심쿵 모드",
    exitIntelligence: "심쿵 모드 종료"
  },
  titleBar: {
    closeTitle: "닫기 방법을 선택해주세요",
    minimizeToTray: "트레이로 최소화",
    exitApp: "앱 종료",
    rememberChoice: "선택 기억하기",
    closeApp: "앱 닫기"
  },
  userPlayList: {
    title: "{name}의 자주 듣는 음악"
  },
  musicList: {
    searchSongs: "곡 검색",
    noSearchResults: "관련 곡을 찾을 수 없습니다",
    switchToNormal: "기본 레이아웃으로 전환",
    switchToCompact: "컴팩트 레이아웃으로 전환",
    playAll: "모두 재생",
    collect: "수집",
    collectSuccess: "수집 성공",
    cancelCollectSuccess: "수집 취소 성공",
    operationFailed: "작업 실패",
    cancelCollect: "수집 취소",
    addToPlaylist: "재생 목록에 추가",
    addToPlaylistSuccess: "재생 목록에 추가 성공",
    songsAlreadyInPlaylist: "곡이 이미 재생 목록에 있습니다",
    locateCurrent: "현재 재생 곡 찾기",
    historyRecommend: "일일 기록 권장",
    fetchDatesFailed: "날짜를 가져오지 못했습니다",
    fetchSongsFailed: "곡을 가져오지 못했습니다",
    noSongs: "노래 없음"
  },
  playlist: {
    import: {
      button: "플레이리스트 가져오기",
      title: "플레이리스트 가져오기",
      description: "메타데이터/텍스트/링크 세 가지 방법으로 플레이리스트 가져오기 지원",
      linkTab: "링크 가져오기",
      textTab: "텍스트 가져오기",
      localTab: "메타데이터 가져오기",
      linkPlaceholder: "플레이리스트 링크를 입력하세요. 한 줄에 하나씩",
      textPlaceholder: "곡 정보를 입력하세요. 형식: 곡명 가수명",
      localPlaceholder: "JSON 형식의 곡 메타데이터를 입력하세요",
      linkTips: "지원되는 링크 소스:",
      linkTip1: "플레이리스트를 위챗/웨이보/QQ로 공유한 후 링크 복사",
      linkTip2: "플레이리스트/개인 홈페이지 링크 직접 복사",
      linkTip3: "기사 링크 직접 복사",
      textTips: "곡 정보를 입력하세요. 한 줄에 한 곡씩",
      textFormat: "형식: 곡명 가수명",
      localTips: "곡 메타데이터를 추가해주세요",
      localFormat: "형식 예시:",
      songNamePlaceholder: "곡명",
      artistNamePlaceholder: "아티스트명",
      albumNamePlaceholder: "앨범명",
      addSongButton: "곡 추가",
      addLinkButton: "링크 추가",
      options: "옵션",
      importToStarPlaylist: "내가 좋아하는 음악으로 가져오기",
      playlistNamePlaceholder: "플레이리스트 이름을 입력하세요",
      importButton: "가져오기 시작",
      emptyLinkWarning: "플레이리스트 링크를 입력해주세요",
      emptyTextWarning: "곡 정보를 입력해주세요",
      emptyLocalWarning: "곡 메타데이터를 입력해주세요",
      invalidJsonFormat: "JSON 형식이 올바르지 않습니다",
      importSuccess: "가져오기 작업 생성 성공",
      importFailed: "가져오기 실패",
      importStatus: "가져오기 상태",
      refresh: "새로고침",
      taskId: "작업 ID",
      status: "상태",
      successCount: "성공 수",
      failReason: "실패 이유",
      unknownError: "알 수 없는 오류",
      statusPending: "처리 대기 중",
      statusProcessing: "처리 중",
      statusSuccess: "가져오기 성공",
      statusFailed: "가져오기 실패",
      statusUnknown: "알 수 없는 상태",
      taskList: "작업 목록",
      taskListTitle: "가져오기 작업 목록",
      action: "작업",
      select: "선택",
      fetchTaskListFailed: "작업 목록 가져오기 실패",
      noTasks: "가져오기 작업이 없습니다",
      clearTasks: "작업 지우기",
      clearTasksConfirmTitle: "지우기 확인",
      clearTasksConfirmContent: "모든 가져오기 작업 기록을 지우시겠습니까? 이 작업은 되돌릴 수 없습니다.",
      confirm: "확인",
      cancel: "취소",
      clearTasksSuccess: "작업 목록이 지워졌습니다",
      clearTasksFailed: "작업 목록 지우기 실패"
    }
  },
  settings: "설정",
  user: "사용자",
  toplist: "순위",
  history: "수집 기록",
  list: "플레이리스트",
  mv: "MV",
  home: "홈",
  search: "검색",
  album: "앨범",
  localMusic: "로컬 음악",
  pages: {
    toplist: {
      desc: "가장 권위 있는 음악 차트, 지금 가장 핫한 음악을 발견하세요"
    },
    mv: {
      desc: "멋진 영상 콘텐츠 탐색",
      loadingMore: "더 불러오는 중...",
      noMore: "— 모든 콘텐츠 로드 완료 —",
      area: {
        all: "전체",
        mainland: "중국 대륙",
        hktw: "홍콩/대만",
        western: "서양",
        japan: "일본",
        korea: "한국"
      }
    },
    list: {
      desc: "더 많은 멋진 플레이리스트를 발견하세요",
      dailyRecommend: "오늘의 추천"
    },
    search: {
      desc: "지금 가장 핫한 검색 트렌드를 탐색하세요"
    },
    album: {
      area: {
        all: "전체",
        chinese: "중화권",
        western: "서양",
        korea: "한국",
        japan: "일본"
      }
    }
  }
};
const __vite_glob_0_32 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: comp$2
}, Symbol.toStringTag, { value: "Module" }));
const donation$2 = {
  description: "귀하의 기부는 서버 유지보수, 도메인 갱신 등을 포함한 개발 및 유지보수 작업을 지원하는 데 사용됩니다.",
  message: "메시지를 남길 때 이메일이나 GitHub 이름을 남겨주세요.",
  refresh: "목록 새로고침",
  toDonateList: "커피 한 잔 사주세요",
  noMessage: "메시지가 없습니다",
  title: "기부 목록"
};
const __vite_glob_0_33 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: donation$2
}, Symbol.toStringTag, { value: "Module" }));
const download$2 = {
  title: "다운로드 관리",
  localMusic: "로컬 음악",
  count: "총 {count}곡",
  clearAll: "기록 지우기",
  settings: "설정",
  tabs: {
    downloading: "다운로드 중",
    downloaded: "다운로드 완료"
  },
  empty: {
    noTasks: "다운로드 작업이 없습니다",
    noDownloaded: "다운로드된 곡이 없습니다",
    noDownloadedHint: "좋아하는 곡을 다운로드하세요"
  },
  progress: {
    total: "전체 진행률: {progress}%"
  },
  status: {
    downloading: "다운로드 중",
    completed: "완료",
    failed: "실패",
    unknown: "알 수 없음"
  },
  artist: {
    unknown: "알 수 없는 가수"
  },
  delete: {
    title: "삭제 확인",
    message: '곡 "{filename}"을(를) 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.',
    confirm: "삭제 확인",
    cancel: "취소",
    success: "삭제 성공",
    failed: "삭제 실패",
    fileNotFound: "파일이 존재하지 않거나 이동되었습니다. 기록에서 제거되었습니다",
    recordRemoved: "파일 삭제 실패, 하지만 기록에서 제거되었습니다"
  },
  clear: {
    title: "다운로드 기록 지우기",
    message: "모든 다운로드 기록을 지우시겠습니까? 이 작업은 다운로드된 음악 파일을 삭제하지 않지만 모든 기록을 지웁니다.",
    confirm: "지우기 확인",
    cancel: "취소",
    success: "다운로드 기록이 지워졌습니다",
    failed: "다운로드 기록 삭제에 실패했습니다"
  },
  message: {
    downloadComplete: "{filename} 다운로드 완료",
    downloadFailed: "{filename} 다운로드 실패: {error}"
  },
  loading: "로딩 중...",
  playStarted: "재생 시작: {name}",
  playFailed: "재생 실패: {name}",
  path: {
    copy: "경로 복사",
    copied: "경로가 클립보드에 복사됨",
    copyFailed: "경로 복사 실패"
  },
  settingsPanel: {
    title: "다운로드 설정",
    path: "다운로드 위치",
    pathDesc: "음악 파일 다운로드 저장 위치 설정",
    pathPlaceholder: "다운로드 경로를 선택해주세요",
    noPathSelected: "먼저 다운로드 경로를 선택해주세요",
    select: "폴더 선택",
    open: "폴더 열기",
    saveLyric: "가사 파일 별도 저장",
    saveLyricDesc: "곡 다운로드 시 .lrc 가사 파일도 함께 저장합니다",
    fileFormat: "파일명 형식",
    fileFormatDesc: "음악 다운로드 시 파일 이름 형식 설정",
    customFormat: "사용자 정의 형식",
    separator: "구분자",
    separators: {
      dash: "공백-공백",
      underscore: "밑줄",
      space: "공백"
    },
    dragToArrange: "드래그하여 정렬하거나 화살표 버튼을 사용하여 순서 조정:",
    formatVariables: "사용 가능한 변수",
    preview: "미리보기 효과:",
    saveSuccess: "다운로드 설정이 저장됨",
    presets: {
      songArtist: "곡명 - 가수명",
      artistSong: "가수명 - 곡명",
      songOnly: "곡명만"
    },
    components: {
      songName: "곡명",
      artistName: "가수명",
      albumName: "앨범명"
    }
  }
};
const __vite_glob_0_34 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: download$2
}, Symbol.toStringTag, { value: "Module" }));
const favorite$2 = {
  title: "내 수집",
  count: "총 {count}곡",
  batchDownload: "일괄 다운로드",
  download: "다운로드 ({count})",
  emptyTip: "아직 수집한 곡이 없습니다",
  downloadSuccess: "다운로드 완료",
  downloadFailed: "다운로드 실패",
  downloading: "다운로드 중입니다. 잠시만 기다려주세요...",
  selectSongsFirst: "먼저 다운로드할 곡을 선택해주세요",
  descending: "내림차순",
  ascending: "오름차순"
};
const __vite_glob_0_35 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: favorite$2
}, Symbol.toStringTag, { value: "Module" }));
const history$2 = {
  title: "재생 기록",
  heatmapTitle: "히트맵",
  playCount: "{count}",
  getHistoryFailed: "기록 가져오기 실패",
  tabs: {
    all: "전체 기록",
    local: "로컬 기록",
    cloud: "클라우드 기록"
  },
  categoryTabs: {
    songs: "곡",
    playlists: "플레이리스트",
    albums: "앨범",
    podcasts: "팟캐스트"
  },
  podcastTabs: {
    episodes: "에피소드",
    radios: "라디오"
  },
  noDescription: "설명 없음",
  noData: "기록 없음",
  getCloudRecordFailed: "클라우드 기록 가져오기 실패",
  needLogin: "cookie를 사용하여 로그인하여 클라우드 기록을 볼 수 있습니다",
  merging: "기록 병합 중...",
  heatmap: {
    title: "재생 히트맵",
    loading: "데이터 로딩 중...",
    unit: "회 재생",
    footerText: "마우스를 올려서 자세히 보기",
    playCount: "{count}회 재생",
    topSongs: "오늘의 인기곡",
    times: "회",
    totalPlays: "총 재생 횟수",
    activeDays: "활동 일수",
    noData: "재생 기록이 없습니다",
    colorTheme: "색상 테마",
    colors: {
      green: "그린",
      blue: "블루",
      orange: "오렌지",
      purple: "퍼플",
      red: "레드"
    },
    mostPlayedSong: "가장 많이 재생한 노래",
    mostActiveDay: "가장 활발한 날",
    latestNightSong: "가장 늘게 재생한 노래"
  }
};
const __vite_glob_0_36 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: history$2
}, Symbol.toStringTag, { value: "Module" }));
const localMusic$2 = {
  title: "로컬 음악",
  scanFolder: "폴더 스캔",
  removeFolder: "폴더 제거",
  scanning: "스캔 중...",
  scanComplete: "스캔 완료",
  playAll: "모두 재생",
  search: "로컬 음악 검색",
  emptyState: "로컬 음악이 없습니다. 폴더를 선택하여 스캔하세요.",
  fileNotFound: "파일을 찾을 수 없거나 이동되었습니다",
  rescan: "다시 스캔",
  songCount: "{count}곡"
};
const __vite_glob_0_37 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: localMusic$2
}, Symbol.toStringTag, { value: "Module" }));
const login$2 = {
  title: {
    qr: "QR코드 로그인",
    phone: "휴대폰 번호 로그인",
    cookie: "Cookie 로그인",
    uid: "UID 로그인"
  },
  qrTip: "넷이즈 클라우드 뮤직 앱으로 QR코드를 스캔하여 로그인",
  phoneTip: "넷이즈 클라우드 계정으로 로그인",
  tokenTip: "유효한 넷이즈 클라우드 뮤직 Cookie을 입력하여 로그인",
  uidTip: "사용자 ID를 입력하여 빠른 로그인",
  placeholder: {
    phone: "휴대폰 번호",
    password: "비밀번호",
    cookie: "넷이즈 클라우드 뮤직 Cookie(token)을 입력하세요",
    uid: "사용자 ID(UID)를 입력하세요"
  },
  button: {
    login: "로그인",
    switchToQr: "QR코드 로그인",
    switchToPhone: "휴대폰 번호 로그인",
    switchToToken: "Cookie 로그인 사용",
    switchToUid: "UID 로그인",
    backToQr: "QR코드 로그인으로 돌아가기",
    cookieLogin: "Cookie 로그인",
    autoGetCookie: "Cookie 자동 가져오기",
    refresh: "새로고침",
    refreshing: "새로고침 중...",
    refreshQr: "QR코드 새로고침"
  },
  message: {
    loginSuccess: "로그인 성공",
    tokenLoginSuccess: "Cookie 로그인 성공",
    uidLoginSuccess: "UID 로그인 성공",
    loadError: "로그인 정보 로드 중 오류 발생",
    qrCheckError: "QR코드 상태 확인 중 오류 발생",
    tokenRequired: "Cookie을 입력하세요",
    tokenInvalid: "Cookie이 유효하지 않습니다. 확인 후 다시 시도하세요",
    uidRequired: "사용자 ID를 입력하세요",
    uidInvalid: "사용자 ID가 유효하지 않거나 사용자가 존재하지 않습니다",
    uidLoginFailed: "UID 로그인에 실패했습니다. 사용자 ID가 올바른지 확인하세요",
    autoGetCookieSuccess: "Cookie 자동 가져오기 성공",
    autoGetCookieFailed: "Cookie 자동 가져오기 실패",
    autoGetCookieTip: "넷이즈 클라우드 뮤직 로그인 페이지를 열겠습니다. 로그인 완료 후 창을 닫아주세요",
    loginFailed: "로그인 실패",
    phoneRequired: "휴대폰 번호를 입력하세요",
    passwordRequired: "비밀번호를 입력하세요",
    phoneLoginFailed: "휴대폰 번호 로그인 실패, 휴대폰 번호와 비밀번호가 올바른지 확인하세요",
    qrCheckFailed: "QR코드 상태 확인 실패, 새로고침하여 다시 시도하세요",
    qrLoading: "QR코드 로딩 중...",
    qrExpired: "QR코드가 만료되었습니다. 클릭하여 새로고침하세요",
    qrExpiredShort: "QR코드 만료됨",
    qrExpiredWarning: "QR코드가 만료되었습니다. 클릭하여 새로운 QR코드를 받으세요",
    qrScanned: "QR코드가 스캔되었습니다. 휴대폰에서 로그인을 확인하세요",
    qrScannedShort: "스캔됨",
    qrScannedInfo: "QR코드가 스캔되었습니다. 휴대폰에서 로그인을 확인하세요",
    qrConfirmed: "로그인 성공, 리다이렉트 중...",
    qrGenerating: "QR코드를 생성 중..."
  },
  qrTitle: "넷이즈 클라우드 뮤직 QR코드 로그인",
  uidWarning: "주의: UID 로그인은 사용자 공개 정보를 확인하는 데만 사용할 수 있으며, 로그인 권한이 필요한 기능에 액세스할 수 없습니다."
};
const __vite_glob_0_38 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: login$2
}, Symbol.toStringTag, { value: "Module" }));
const player$2 = {
  nowPlaying: "현재 재생 중",
  playlist: "재생 목록",
  lyrics: "가사",
  previous: "이전",
  play: "재생",
  pause: "일시정지",
  next: "다음",
  volumeUp: "볼륨 증가",
  volumeDown: "볼륨 감소",
  mute: "음소거",
  unmute: "음소거 해제",
  songNum: "총 곡 수: {num}",
  addCorrection: "{num}초 앞당기기",
  subtractCorrection: "{num}초 지연",
  playFailed: "현재 곡 재생 실패, 다음 곡 재생",
  parseFailedPlayNext: "곡 분석 실패, 다음 곡 재생",
  consecutiveFailsError: "재생 오류가 발생했습니다. 네트워크 문제 또는 유효하지 않은 음원일 수 있습니다. 재생 목록을 변경하거나 나중에 다시 시도하세요",
  playMode: {
    sequence: "순차 재생",
    loop: "한 곡 반복",
    random: "랜덤 재생"
  },
  fullscreen: {
    enter: "전체화면",
    exit: "전체화면 종료"
  },
  close: "닫기",
  modeHint: {
    single: "한 곡 반복",
    list: "자동으로 다음 곡 재생"
  },
  lrc: {
    noLrc: "가사가 없습니다. 음악을 감상해주세요",
    noAutoScroll: "본 가사는 자동 스크롤을 지원하지 않습니다"
  },
  reparse: {
    title: "음원 선택",
    desc: "음원을 클릭하여 직접 분석하세요. 다음에 이 곡을 재생할 때 선택한 음원을 사용합니다",
    success: "재분석 성공",
    failed: "재분석 실패",
    warning: "음원을 선택해주세요",
    bilibiliNotSupported: "B站 비디오는 재분석을 지원하지 않습니다",
    processing: "분석 중...",
    clear: "사용자 정의 음원 지우기",
    customApiFailed: "사용자 정의 API 분석 실패, 기본 음원을 시도합니다...",
    customApiError: "사용자 정의 API 요청 오류, 기본 음원을 시도합니다..."
  },
  playBar: {
    expand: "가사 펼치기",
    collapse: "가사 접기",
    like: "좋아요",
    lyric: "가사",
    noSongPlaying: "재생 중인 곡이 없습니다",
    eq: "이퀄라이저",
    playList: "재생 목록",
    reparse: "재분석",
    playMode: {
      sequence: "순차 재생",
      loop: "반복 재생",
      random: "랜덤 재생"
    },
    play: "재생 시작",
    pause: "재생 일시정지",
    prev: "이전 곡",
    next: "다음 곡",
    volume: "볼륨",
    favorite: "{name} 즐겨찾기 추가됨",
    unFavorite: "{name} 즐겨찾기 해제됨",
    miniPlayBar: "미니 재생바",
    playbackSpeed: "재생 속도",
    advancedControls: "고급 설정",
    intelligenceMode: {
      title: "인텔리전스 모드",
      needCookieLogin: "쿠키 방식으로 로그인한 후 인텔리전스 모드를 사용할 수 있습니다",
      noFavoritePlaylist: "내가 좋아하는 음악 재생목록을 찾을 수 없습니다",
      noLikedSongs: "아직 좋아한 노래가 없습니다",
      loading: "인텔리전스 모드를 불러오는 중",
      success: "총 {count}곡을 불러왔습니다",
      failed: "인텔리전스 모드 목록을 가져오는 데 실패했습니다",
      error: "인텔리전스 모드 재생 오류"
    }
  },
  eq: {
    title: "이퀄라이저",
    reset: "재설정",
    on: "켜기",
    off: "끄기",
    bass: "저음",
    midrange: "중음",
    treble: "고음",
    presets: {
      flat: "플랫",
      pop: "팝",
      rock: "록",
      classical: "클래식",
      jazz: "재즈",
      electronic: "일렉트로닉",
      hiphop: "힙합",
      rb: "R&B",
      metal: "메탈",
      vocal: "보컬",
      dance: "댄스",
      acoustic: "어쿠스틱",
      custom: "사용자 정의"
    }
  },
  // 플레이어 설정
  settings: {
    title: "재생 설정",
    playbackSpeed: "재생 속도"
  },
  sleepTimer: {
    title: "타이머 종료",
    cancel: "타이머 취소",
    timeMode: "시간으로 종료",
    songsMode: "곡 수로 종료",
    playlistEnd: "재생 목록 완료 후 종료",
    afterPlaylist: "재생 목록 완료 후 종료",
    activeUntilEnd: "목록 끝까지 재생",
    minutes: "분",
    hours: "시간",
    songs: "곡",
    set: "설정",
    timerSetSuccess: "{minutes}분 후 종료로 설정됨",
    songsSetSuccess: "{songs}곡 재생 후 종료로 설정됨",
    playlistEndSetSuccess: "재생 목록 완료 후 종료로 설정됨",
    timerCancelled: "타이머 종료 취소됨",
    timerEnded: "타이머 종료 실행됨",
    playbackStopped: "음악 재생이 중지됨",
    minutesRemaining: "남은 시간 {minutes}분",
    songsRemaining: "남은 곡 수 {count}곡"
  },
  playList: {
    clearAll: "재생 목록 비우기",
    alreadyEmpty: "재생 목록이 이미 비어있습니다",
    cleared: "재생 목록이 비워졌습니다",
    empty: "재생 목록이 비어있습니다",
    clearConfirmTitle: "재생 목록 비우기",
    clearConfirmContent: "재생 목록의 모든 곡을 삭제하고 현재 재생을 중지합니다. 계속하시겠습니까?"
  }
};
const __vite_glob_0_39 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: player$2
}, Symbol.toStringTag, { value: "Module" }));
const podcast$2 = {
  podcast: "팟캐스트",
  mySubscriptions: "내 구독",
  discover: "발견",
  categories: "카테고리",
  todayPerfered: "오늘의 추천",
  recommended: "추천",
  hotRanking: "인기",
  newRanking: "신규",
  subscribeCount: "구독자",
  programCount: "에피소드",
  subscribe: "구독",
  subscribed: "구독 중",
  unsubscribe: "구독 취소",
  unsubscribed: "구독이 취소되었습니다",
  subscribeSuccess: "구독되었습니다",
  unsubscribeFailed: "구독 취소에 실패했습니다",
  subscribeFailed: "구독에 실패했습니다",
  radioDetail: "라디오 상세",
  programList: "에피소드 목록",
  playProgram: "재생",
  recentPlayed: "최근 재생",
  listeners: "청취자",
  noSubscriptions: "구독 없음",
  goDiscover: "팟캐스트 찾기",
  searchPodcast: "팟캐스트 검색",
  category: "카테고리",
  all: "전체",
  dj: "DJ",
  episodes: "화",
  playAll: "전체 재생",
  popularCategories: "인기 카테고리",
  allCategories: "모든 카테고리",
  categoryRadios: "카테고리 라디오",
  exploreCategoryRadios: "더 많은 멋진 라디오 탐색",
  hotRadios: "인기 라디오",
  noCategoryRadios: "이 카테고리에 라디오가 없습니다",
  searchPlaceholder: "팟캐스트, 에피소드 검색...",
  searchResults: "검색 결과"
};
const __vite_glob_0_40 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: podcast$2
}, Symbol.toStringTag, { value: "Module" }));
const search$2 = {
  title: {
    hotSearch: "인기 검색",
    searchList: "검색 목록",
    searchHistory: "검색 기록"
  },
  button: {
    clear: "지우기",
    back: "뒤로",
    playAll: "재생 목록"
  },
  loading: {
    more: "로딩 중...",
    failed: "검색 실패",
    searching: "검색 중..."
  },
  noMore: "더 이상 없음",
  error: {
    searchFailed: "검색 실패"
  },
  search: {
    single: "단일곡",
    album: "앨범",
    playlist: "플레이리스트",
    mv: "MV",
    djradio: "라디오",
    bilibili: "B站"
  },
  history: "검색 기록",
  hot: "인기 검색",
  suggestions: "검색 제안"
};
const __vite_glob_0_41 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: search$2
}, Symbol.toStringTag, { value: "Module" }));
const settings$2 = {
  theme: "테마",
  language: "언어",
  regard: "정보",
  logout: "로그아웃",
  sections: {
    basic: "기본 설정",
    playback: "재생 설정",
    application: "애플리케이션 설정",
    network: "네트워크 설정",
    system: "시스템 관리",
    donation: "후원 지원",
    about: "정보"
  },
  basic: {
    themeMode: "테마 모드",
    themeModeDesc: "낮/밤 테마 전환",
    autoTheme: "시스템 따라가기",
    manualTheme: "수동 전환",
    language: "언어 설정",
    languageDesc: "표시 언어 전환",
    tokenManagement: "Cookie 관리",
    tokenManagementDesc: "넷이즈 클라우드 뮤직 로그인 Cookie 관리",
    tokenStatus: "현재 Cookie 상태",
    tokenSet: "설정됨",
    tokenNotSet: "설정되지 않음",
    setToken: "Cookie 설정",
    modifyToken: "Cookie 수정",
    clearToken: "Cookie 지우기",
    font: "폰트 설정",
    fontDesc: "폰트 선택, 앞에 있는 폰트를 우선 사용",
    fontScope: {
      global: "전역",
      lyric: "가사만"
    },
    animation: "애니메이션 속도",
    animationDesc: "애니메이션 활성화 여부",
    animationSpeed: {
      slow: "매우 느림",
      normal: "보통",
      fast: "매우 빠름"
    },
    fontPreview: {
      title: "폰트 미리보기",
      chinese: "中文",
      english: "English",
      japanese: "日本語",
      korean: "한국어",
      chineseText: "静夜思 床前明月光 疑是地上霜",
      englishText: "The quick brown fox jumps over the lazy dog",
      japaneseText: "あいうえお かきくけこ さしすせそ",
      koreanText: "가나다라마 바사아자차 카타파하"
    },
    gpuAcceleration: "GPU 가속",
    gpuAccelerationDesc: "GPU 가속을 사용하면 애니메이션이 빠르게 재생되고 애니메이션이 느리게 재생되는 것보다 느릴 수 있습니다.",
    gpuAccelerationRestart: "GPU 가속 설정을 변경하면 애플리케이션을 다시 시작해야 합니다",
    gpuAccelerationChangeSuccess: "GPU 가속 설정이 업데이트되었습니다. 애플리케이션을 다시 시작하여 적용하십시오",
    gpuAccelerationChangeError: "GPU 가속 설정 업데이트에 실패했습니다",
    tabletMode: "태블릿 모드",
    tabletModeDesc: "태블릿 모드를 사용하면 모바일 기기에서 PC 스타일의 인터페이스를 사용할 수 있습니다"
  },
  playback: {
    quality: "음질 설정",
    qualityDesc: "음악 재생 음질 선택 (넷이즈 클라우드 VIP)",
    qualityOptions: {
      standard: "표준",
      higher: "높음",
      exhigh: "매우 높음",
      lossless: "무손실",
      hires: "Hi-Res",
      jyeffect: "HD 서라운드",
      sky: "몰입형 서라운드",
      dolby: "돌비 애트모스",
      jymaster: "초고화질 마스터"
    },
    musicSources: "음원 설정",
    musicSourcesDesc: "음악 해석에 사용할 음원 플랫폼 선택",
    musicSourcesWarning: "최소 하나의 음원 플랫폼을 선택해야 합니다",
    musicUnblockEnable: "음악 해석 활성화",
    musicUnblockEnableDesc: "활성화하면 재생할 수 없는 음악을 해석하려고 시도합니다",
    configureMusicSources: "음원 구성",
    selectedMusicSources: "선택된 음원：",
    noMusicSources: "음원이 선택되지 않음",
    gdmusicInfo: "GD 뮤직은 여러 플랫폼 음원을 자동으로 해석하고 최적의 결과를 자동 선택합니다",
    autoPlay: "자동 재생",
    autoPlayDesc: "앱을 다시 열 때 자동으로 재생을 계속할지 여부",
    audioDevice: "오디오 출력 장치",
    audioDeviceDesc: "스피커, 헤드폰 또는 블루투스 장치와 같은 오디오 출력 장치 선택",
    testAudio: "테스트",
    selectAudioDevice: "출력 장치 선택",
    showStatusBar: "상태바 제어 기능 표시 여부",
    showStatusBarContent: "Mac 상태바에 음악 제어 기능을 표시할 수 있습니다 (재시작 후 적용)",
    fallbackParser: "대체 분석 서비스 (GD Music)",
    fallbackParserDesc: '"GD Music"을 선택하고 일반 음원을 사용할 수 없을 때 이 서비스를 사용합니다.',
    parserGD: "GD Music (내장)",
    parserCustom: "사용자 지정 API",
    // 음원 라벨
    sourceLabels: {
      migu: "Migu",
      kugou: "Kugou",
      kuwo: "Kuwo",
      pyncmd: "NetEase (내장)",
      qq: "QQ Music",
      joox: "JOOX",
      bilibili: "Bilibili",
      gdmusic: "GD Music",
      lxMusic: "LX Music",
      custom: "사용자 지정 API"
    },
    customApi: {
      sectionTitle: "사용자 지정 API 설정",
      importConfig: "JSON 설정 가져오기",
      currentSource: "현재 음원",
      notImported: "아직 사용자 지정 음원을 가져오지 않았습니다.",
      importSuccess: "음원 가져오기 성공: {name}",
      importFailed: "가져오기 실패: {message}",
      enableHint: "사용하려면 먼저 JSON 구성 파일을 가져오세요",
      status: {
        imported: "사용자 지정 음원 가져옴",
        notImported: "가져오지 않음"
      }
    },
    lxMusic: {
      tabs: {
        sources: "음원 선택",
        lxMusic: "낙설 음원",
        customApi: "사용자 정의 API"
      },
      scripts: {
        title: "가져온 스크립트",
        importLocal: "로컬 가져오기",
        importOnline: "온라인 가져오기",
        urlPlaceholder: "낙설 음원 스크립트 URL 입력",
        importBtn: "가져오기",
        empty: "가져온 낙설 음원이 없습니다",
        notConfigured: "설정되지 않음 (낙설 음원 탭에서 설정하세요)",
        importHint: "소스 확장을 위해 호환되는 사용자 정의 API 플러그인을 가져옵니다",
        noScriptWarning: "먼저 낙설 음원 스크립트를 가져오세요",
        noSelectionWarning: "먼저 낙설 음원 소스를 선택하세요",
        notFound: "음원이 존재하지 않습니다",
        switched: "음원으로 전환되었습니다: {name}",
        deleted: "음원이 삭제되었습니다: {name}",
        enterUrl: "스크립트 URL을 입력하세요",
        invalidUrl: "유효하지 않은 URL 형식",
        invalidScript: "유효하지 않은 낙설 음원 스크립트입니다 (globalThis.lx 코드를 찾을 수 없음)",
        nameRequired: "이름은 비워둘 수 없습니다",
        renameSuccess: "이름이 변경되었습니다"
      }
    }
  },
  application: {
    closeAction: "닫기 동작",
    closeActionDesc: "창을 닫을 때의 동작 선택",
    closeOptions: {
      ask: "매번 묻기",
      minimize: "트레이로 최소화",
      close: "직접 종료"
    },
    shortcut: "단축키 설정",
    shortcutDesc: "전역 단축키 사용자 정의",
    download: "다운로드 관리",
    downloadDesc: "다운로드 목록 버튼을 항상 표시할지 여부",
    unlimitedDownload: "무제한 다운로드",
    unlimitedDownloadDesc: "활성화하면 음악을 무제한으로 다운로드합니다 (다운로드 실패가 발생할 수 있음), 기본 제한 300곡",
    downloadPath: "다운로드 디렉토리",
    downloadPathDesc: "음악 파일의 다운로드 위치 선택",
    remoteControl: "원격 제어",
    remoteControlDesc: "원격 제어 기능 설정"
  },
  network: {
    apiPort: "음악 API 포트",
    apiPortDesc: "수정 후 앱을 재시작해야 합니다",
    proxy: "프록시 설정",
    proxyDesc: "음악에 액세스할 수 없을 때 프록시를 활성화할 수 있습니다",
    proxyHost: "프록시 주소",
    proxyHostPlaceholder: "프록시 주소를 입력하세요",
    proxyPort: "프록시 포트",
    proxyPortPlaceholder: "프록시 포트를 입력하세요",
    realIP: "realIP 설정",
    realIPDesc: "제한으로 인해 이 프로젝트는 해외에서 사용할 때 제한을 받을 수 있으며, realIP 매개변수를 사용하여 국내 IP를 전달하여 해결할 수 있습니다",
    messages: {
      proxySuccess: "프록시 설정이 저장되었습니다. 앱을 재시작한 후 적용됩니다",
      proxyError: "입력이 올바른지 확인하세요",
      realIPSuccess: "실제 IP 설정이 저장되었습니다",
      realIPError: "유효한 IP 주소를 입력하세요"
    }
  },
  system: {
    cache: "캐시 관리",
    cacheDesc: "캐시 지우기",
    diskCache: "디스크 캐시",
    diskCacheDesc: "재생한 음악과 가사를 로컬 디스크에 캐시하여 재생 속도를 높입니다",
    cacheDirectory: "캐시 디렉터리",
    cacheDirectoryDesc: "음악 및 가사 캐시 저장 경로를 사용자 지정",
    selectDirectory: "디렉터리 선택",
    openDirectory: "디렉터리 열기",
    cacheMaxSize: "캐시 용량 제한",
    cacheMaxSizeDesc: "용량 제한 도달 시 오래된 캐시를 자동 정리합니다",
    cleanupPolicy: "정리 정책",
    cleanupPolicyDesc: "캐시 용량 제한 도달 시 적용할 자동 정리 규칙",
    cleanupPolicyOptions: {
      lru: "최근 사용 안 함 우선",
      fifo: "선입선출"
    },
    cacheStatus: "캐시 상태",
    cacheStatusDesc: "사용량 {used} / 제한 {limit}",
    cacheStatusDetail: "음악 {musicCount}곡, 가사 {lyricCount}곡",
    manageDiskCache: "수동 디스크 캐시 정리",
    manageDiskCacheDesc: "캐시 유형별로 정리",
    clearMusicCache: "음악 캐시 정리",
    clearLyricCache: "가사 캐시 정리",
    clearAllCache: "전체 캐시 정리",
    switchDirectoryMigrateTitle: "기존 캐시가 감지되었습니다",
    switchDirectoryMigrateContent: "기존 캐시를 새 디렉터리로 마이그레이션할까요?",
    switchDirectoryMigrateConfirm: "마이그레이션",
    switchDirectoryDestroyTitle: "기존 캐시 삭제",
    switchDirectoryDestroyContent: "마이그레이션하지 않을 경우, 이전 디렉터리의 캐시 파일을 삭제할까요?",
    switchDirectoryDestroyConfirm: "삭제",
    switchDirectoryKeepOld: "기존 캐시 유지",
    cacheClearTitle: "지울 캐시 유형을 선택하세요：",
    cacheTypes: {
      history: {
        label: "재생 기록",
        description: "재생한 곡 기록 지우기"
      },
      favorite: {
        label: "즐겨찾기 기록",
        description: "로컬 즐겨찾기 곡 기록 지우기 (클라우드 즐겨찾기에는 영향 없음)"
      },
      user: {
        label: "사용자 데이터",
        description: "로그인 정보 및 사용자 관련 데이터 지우기"
      },
      settings: {
        label: "앱 설정",
        description: "앱의 모든 사용자 정의 설정 지우기"
      },
      downloads: {
        label: "다운로드 기록",
        description: "다운로드 기록 지우기 (다운로드된 파일은 삭제되지 않음)"
      },
      resources: {
        label: "음악 리소스",
        description: "로드된 음악 파일, 가사 등 리소스 캐시 지우기"
      },
      lyrics: {
        label: "가사 리소스",
        description: "로드된 가사 리소스 캐시 지우기"
      }
    },
    restart: "재시작",
    restartDesc: "앱 재시작",
    messages: {
      clearSuccess: "지우기 성공, 일부 설정은 재시작 후 적용됩니다",
      diskCacheClearSuccess: "디스크 캐시를 정리했습니다",
      diskCacheClearFailed: "디스크 캐시 정리에 실패했습니다",
      diskCacheStatsLoadFailed: "캐시 상태를 불러오지 못했습니다",
      switchDirectorySuccess: "캐시 디렉터리가 변경되었습니다. 기존 캐시는 유지됩니다",
      switchDirectoryFailed: "캐시 디렉터리 변경에 실패했습니다",
      switchDirectoryMigrated: "캐시 디렉터리를 변경하고 {count}개 파일을 마이그레이션했습니다",
      switchDirectoryDestroyed: "캐시 디렉터리를 변경하고 기존 캐시 {count}개 파일을 삭제했습니다"
    }
  },
  about: {
    version: "버전",
    checkUpdate: "업데이트 확인",
    checking: "확인 중...",
    latest: "현재 최신 버전입니다",
    hasUpdate: "새 버전 발견",
    gotoUpdate: "업데이트하러 가기",
    manualUpdate: "수동 업데이트",
    gotoGithub: "Github로 이동",
    author: "작성자",
    authorDesc: "algerkong 별점🌟 부탁드려요",
    messages: {
      checkError: "업데이트 확인 실패, 나중에 다시 시도하세요"
    }
  },
  validation: {
    selectProxyProtocol: "프록시 프로토콜을 선택하세요",
    proxyHost: "프록시 주소를 입력하세요",
    portNumber: "유효한 포트 번호를 입력하세요 (1-65535)"
  },
  lyricSettings: {
    title: "가사 설정",
    tabs: {
      display: "표시",
      interface: "인터페이스",
      typography: "텍스트",
      background: "배경",
      mobile: "모바일"
    },
    pureMode: "순수 모드",
    hideCover: "커버 숨기기",
    centerDisplay: "중앙 표시",
    showTranslation: "번역 표시",
    hideLyrics: "가사 숨기기",
    hidePlayBar: "재생바 숨기기",
    hideMiniPlayBar: "미니 재생바 숨기기",
    showMiniPlayBar: "미니 재생바 표시",
    backgroundTheme: "배경 테마",
    themeOptions: {
      default: "기본",
      light: "밝음",
      dark: "어둠"
    },
    fontSize: "폰트 크기",
    fontSizeMarks: {
      small: "작음",
      medium: "중간",
      large: "큼"
    },
    fontWeight: "글꼴 두께",
    fontWeightMarks: {
      thin: "가늘게",
      normal: "보통",
      bold: "굵게"
    },
    letterSpacing: "글자 간격",
    letterSpacingMarks: {
      compact: "좁음",
      default: "기본",
      loose: "넓음"
    },
    lineHeight: "줄 높이",
    lineHeightMarks: {
      compact: "좁음",
      default: "기본",
      loose: "넓음"
    },
    contentWidth: "콘텐츠 너비",
    mobileLayout: "모바일 레이아웃",
    layoutOptions: {
      default: "기본",
      ios: "iOS 스타일",
      android: "안드로이드 스타일"
    },
    mobileCoverStyle: "커버 스타일",
    coverOptions: {
      record: "레코드",
      square: "정사각형",
      full: "전체화면"
    },
    lyricLines: "가사 줄 수",
    mobileUnavailable: "이 설정은 모바일에서만 사용 가능합니다",
    // 배경 설정
    background: {
      useCustomBackground: "사용자 정의 배경 사용",
      backgroundMode: "배경 모드",
      modeOptions: {
        solid: "단색",
        gradient: "그라데이션",
        image: "이미지",
        css: "CSS"
      },
      solidColor: "색상 선택",
      presetColors: "프리셋 색상",
      customColor: "사용자 정의 색상",
      gradientEditor: "그라데이션 편집기",
      gradientColors: "그라데이션 색상",
      gradientDirection: "그라데이션 방향",
      directionOptions: {
        toBottom: "위에서 아래로",
        toRight: "왼쪽에서 오른쪽으로",
        toBottomRight: "왼쪽 위에서 오른쪽 아래로",
        angle45: "45도",
        toTop: "아래에서 위로",
        toLeft: "오른쪽에서 왼쪽으로"
      },
      addColor: "색상 추가",
      removeColor: "색상 제거",
      imageUpload: "이미지 업로드",
      imagePreview: "이미지 미리보기",
      clearImage: "이미지 지우기",
      imageBlur: "흐림",
      imageBrightness: "밝기",
      customCss: "사용자 정의 CSS 스타일",
      customCssPlaceholder: "CSS 스타일 입력, 예: background: linear-gradient(...)",
      customCssHelp: "모든 CSS background 속성 지원",
      reset: "기본값으로 재설정",
      fileSizeLimit: "이미지 크기 제한: 20MB",
      invalidImageFormat: "잘못된 이미지 형식",
      imageTooLarge: "이미지가 너무 큽니다. 20MB 미만의 이미지를 선택하세요"
    }
  },
  translationEngine: "가사 번역 엔진",
  translationEngineOptions: {
    none: "닫기",
    opencc: "OpenCC 중국어 번체"
  },
  themeColor: {
    title: "가사 테마 색상",
    presetColors: "미리 설정된 색상",
    customColor: "사용자 정의 색상",
    preview: "미리보기 효과",
    previewText: "가사 효과",
    colorNames: {
      "spotify-green": "Spotify 그린",
      "apple-blue": "애플 블루",
      "youtube-red": "YouTube 레드",
      orange: "활력 오렌지",
      purple: "신비 퍼플",
      pink: "벚꽃 핑크"
    },
    tooltips: {
      openColorPicker: "색상 선택기 열기",
      closeColorPicker: "색상 선택기 닫기"
    },
    placeholder: "#1db954"
  },
  shortcutSettings: {
    title: "단축키 설정",
    shortcut: "단축키",
    shortcutDesc: "단축키 사용자 정의",
    summaryReady: "단축키 구성이 저장 가능한 상태입니다",
    summaryRecording: "새 단축키 조합을 입력 중입니다",
    summaryBlocked: "충돌 또는 잘못된 항목을 먼저 수정하세요",
    platformHintMac: "macOS에서는 CommandOrControl이 Cmd로 표시됩니다",
    platformHintWindows: "Windows에서는 CommandOrControl이 Ctrl로 표시됩니다",
    platformHintLinux: "Linux에서는 CommandOrControl이 Ctrl로 표시됩니다",
    platformHintGeneric: "CommandOrControl은 운영체제에 맞게 자동 변환됩니다",
    enabledCount: "활성화됨",
    recordingTip: "필드를 클릭 후 조합키 입력, Esc 취소, Delete 비활성화",
    shortcutConflict: "단축키 충돌",
    inputPlaceholder: "클릭하여 단축키 입력",
    clickToRecord: "클릭 후 단축키 입력",
    recording: "입력 중...",
    resetShortcuts: "기본값 복원",
    restoreSingle: "복원",
    disableAll: "모두 비활성화",
    enableAll: "모두 활성화",
    groups: {
      playback: "재생 제어",
      sound: "볼륨 및 즐겨찾기",
      window: "창 제어"
    },
    togglePlay: "재생/일시정지",
    togglePlayDesc: "현재 재생 상태를 전환합니다",
    prevPlay: "이전 곡",
    prevPlayDesc: "이전 곡으로 이동합니다",
    nextPlay: "다음 곡",
    nextPlayDesc: "다음 곡으로 이동합니다",
    volumeUp: "볼륨 증가",
    volumeUpDesc: "플레이어 볼륨을 높입니다",
    volumeDown: "볼륨 감소",
    volumeDownDesc: "플레이어 볼륨을 낮춥니다",
    toggleFavorite: "즐겨찾기/즐겨찾기 취소",
    toggleFavoriteDesc: "현재 곡 즐겨찾기를 전환합니다",
    toggleWindow: "창 표시/숨기기",
    toggleWindowDesc: "메인 창을 빠르게 표시/숨김합니다",
    scopeGlobal: "전역",
    scopeApp: "앱 내",
    enabled: "활성화",
    disabled: "비활성화",
    issueInvalid: "잘못된 조합",
    issueReserved: "시스템 예약",
    registrationWarningTitle: "다음 단축키는 등록되지 않았습니다",
    registrationOccupied: "시스템 또는 다른 앱에서 사용 중",
    registrationInvalid: "단축키 형식이 잘못됨",
    messages: {
      resetSuccess: "기본 단축키로 복원되었습니다. 저장을 잊지 마세요",
      conflict: "충돌하는 단축키가 있습니다. 다시 설정하세요",
      saveSuccess: "단축키 설정이 저장되었습니다",
      saveError: "단축키 저장 실패, 다시 시도하세요",
      saveValidationError: "단축키 검증에 실패했습니다. 설정을 확인하세요",
      partialRegistered: "저장되었지만 일부 전역 단축키는 등록되지 않았습니다",
      cancelEdit: "수정이 취소되었습니다",
      clearToDisable: "해당 단축키가 비활성화되었습니다",
      invalidShortcut: "잘못된 단축키입니다. 유효한 조합을 입력하세요",
      disableAll: "모든 단축키가 비활성화되었습니다. 저장을 잊지 마세요",
      enableAll: "모든 단축키가 활성화되었습니다. 저장을 잊지 마세요"
    }
  },
  remoteControl: {
    title: "원격 제어",
    enable: "원격 제어 활성화",
    port: "서비스 포트",
    allowedIps: "허용된 IP 주소",
    addIp: "IP 추가",
    emptyListHint: "빈 목록은 모든 IP 액세스를 허용함을 의미합니다",
    saveSuccess: "원격 제어 설정이 저장되었습니다",
    accessInfo: "원격 제어 액세스 주소:"
  },
  cookie: {
    title: "Cookie 설정",
    description: "넷이즈 클라우드 뮤직의 Cookie를 입력하세요:",
    placeholder: "완전한 Cookie를 붙여넣으세요...",
    help: {
      format: 'Cookie는 일반적으로 "MUSIC_U="로 시작합니다',
      source: "브라우저 개발자 도구의 네트워크 요청에서 얻을 수 있습니다",
      storage: "Cookie 설정 후 자동으로 로컬 저장소에 저장됩니다"
    },
    action: {
      save: "Cookie 저장",
      paste: "붙여넣기",
      clear: "지우기"
    },
    validation: {
      required: "Cookie를 입력하세요",
      format: "Cookie 형식이 올바르지 않을 수 있습니다. MUSIC_U가 포함되어 있는지 확인하세요"
    },
    message: {
      saveSuccess: "Cookie 저장 성공",
      saveError: "Cookie 저장 실패",
      pasteSuccess: "붙여넣기 성공",
      pasteError: "붙여넣기 실패, 수동으로 복사하세요"
    },
    info: {
      length: "현재 길이: {length} 문자"
    }
  }
};
const __vite_glob_0_42 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: settings$2
}, Symbol.toStringTag, { value: "Module" }));
const songItem$2 = {
  menu: {
    play: "재생",
    playNext: "다음에 재생",
    download: "곡 다운로드",
    downloadLyric: "가사 다운로드",
    addToPlaylist: "플레이리스트에 추가",
    favorite: "좋아요",
    unfavorite: "좋아요 취소",
    removeFromPlaylist: "플레이리스트에서 삭제",
    dislike: "싫어요",
    undislike: "싫어요 취소"
  },
  message: {
    downloading: "다운로드 중입니다. 잠시 기다려주세요...",
    downloadFailed: "다운로드 실패",
    downloadQueued: "다운로드 대기열에 추가됨",
    addedToNextPlay: "다음 재생에 추가됨",
    getUrlFailed: "음악 다운로드 주소 가져오기 실패, 로그인 상태를 확인하세요",
    noLyric: "이 곡에는 가사가 없습니다",
    lyricDownloaded: "가사 다운로드 완료",
    lyricDownloadFailed: "가사 다운로드 실패"
  },
  dialog: {
    dislike: {
      title: "알림!",
      content: "이 곡을 싫어한다고 확인하시겠습니까? 다시 들어가면 일일 추천에서 제외됩니다.",
      positiveText: "싫어요",
      negativeText: "취소"
    }
  }
};
const __vite_glob_0_43 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: songItem$2
}, Symbol.toStringTag, { value: "Module" }));
const user$2 = {
  profile: {
    followers: "팔로워",
    following: "팔로잉",
    level: "레벨"
  },
  playlist: {
    created: "생성한 플레이리스트",
    mine: "내가 만든",
    trackCount: "{count}곡",
    playCount: "{count}회 재생"
  },
  tabs: {
    created: "생성",
    favorite: "즐겨찾기",
    album: "앨범"
  },
  ranking: {
    title: "음악 청취 순위",
    playCount: "{count}회"
  },
  follow: {
    title: "팔로잉 목록",
    viewPlaylist: "플레이리스트 보기",
    noFollowings: "팔로잉이 없습니다",
    loadMore: "더 보기",
    noSignature: "이 사람은 게을러서 아무것도 남기지 않았습니다",
    userFollowsTitle: "의 팔로잉",
    myFollowsTitle: "내 팔로잉"
  },
  follower: {
    title: "팔로워 목록",
    noFollowers: "팔로워가 없습니다",
    loadMore: "더 보기",
    userFollowersTitle: "의 팔로워",
    myFollowersTitle: "내 팔로워"
  },
  detail: {
    playlists: "플레이리스트",
    records: "음악 청취 순위",
    noPlaylists: "플레이리스트가 없습니다",
    noRecords: "음악 청취 기록이 없습니다",
    artist: "아티스트",
    noSignature: "이 사람은 게을러서 아무것도 남기지 않았습니다",
    invalidUserId: "사용자 ID가 유효하지 않습니다",
    noRecordPermission: "{name}님이 음악 청취 순위를 보지 못하게 했습니다"
  },
  message: {
    loadFailed: "사용자 페이지 로드 실패",
    deleteSuccess: "삭제 성공",
    deleteFailed: "삭제 실패"
  }
};
const __vite_glob_0_44 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: user$2
}, Symbol.toStringTag, { value: "Module" }));
const artist$1 = {
  hotSongs: "热门歌曲",
  albums: "专辑",
  description: "艺人介绍"
};
const __vite_glob_0_45 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: artist$1
}, Symbol.toStringTag, { value: "Module" }));
const common$2 = {
  play: "播放",
  next: "下一首",
  previous: "上一首",
  volume: "音量",
  settings: "设置",
  search: "搜索",
  loading: "加载中...",
  loadingMore: "加载更多...",
  alipay: "支付宝",
  wechat: "微信支付",
  on: "开启",
  off: "关闭",
  show: "显示",
  hide: "隐藏",
  confirm: "确认",
  cancel: "取消",
  clear: "清空",
  configure: "配置",
  open: "打开",
  modify: "修改",
  success: "操作成功",
  error: "操作失败",
  warning: "警告",
  info: "提示",
  save: "保存",
  delete: "删除",
  refresh: "刷新",
  retry: "重试",
  reset: "重置",
  loadFailed: "加载失败",
  noData: "暂无数据",
  back: "返回",
  copySuccess: "已复制到剪贴板",
  copyFailed: "复制失败",
  validation: {
    required: "此项是必填的",
    invalidInput: "输入无效",
    selectRequired: "请选择一个选项",
    numberRange: "请输入 {min} 到 {max} 之间的数字"
  },
  viewMore: "查看更多",
  noMore: "没有更多了",
  selectAll: "全选",
  playAll: "播放全部",
  expand: "展开",
  collapse: "收起",
  songCount: "{count}首",
  language: "语言",
  today: "今天",
  yesterday: "昨天",
  tray: {
    show: "显示",
    quit: "退出",
    playPause: "播放/暂停",
    prev: "上一首",
    next: "下一首",
    pause: "暂停",
    play: "播放",
    favorite: "收藏"
  }
};
const __vite_glob_0_46 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: common$2
}, Symbol.toStringTag, { value: "Module" }));
const comp$1 = {
  more: "更多",
  homeListItem: {
    loading: "加载中..."
  },
  installApp: {
    description: "安装应用程序，获得更好的体验",
    noPrompt: "不再提示",
    install: "立即安装",
    cancel: "暂不安装",
    download: "下载",
    downloadFailed: "下载失败",
    downloadComplete: "下载完成",
    downloadProblem: "下载遇到问题？去",
    downloadProblemLinkText: "下载最新版本"
  },
  playlistDrawer: {
    title: "添加到歌单",
    createPlaylist: "创建新歌单",
    cancelCreate: "取消创建",
    create: "创建",
    playlistName: "歌单名称",
    privatePlaylist: "私密歌单",
    publicPlaylist: "公开歌单",
    createSuccess: "歌单创建成功",
    createFailed: "歌单创建失败",
    addSuccess: "歌曲添加成功",
    addFailed: "歌曲添加失败",
    private: "私密",
    public: "公开",
    count: "首歌曲",
    loginFirst: "请先登录",
    getPlaylistFailed: "获取歌单失败",
    inputPlaylistName: "请输入歌单名称"
  },
  update: {
    title: "发现新版本",
    currentVersion: "当前版本",
    cancel: "暂不更新",
    checking: "检查更新中...",
    prepareDownload: "准备下载...",
    downloading: "下载中...",
    readyToInstall: "更新包已下载完成，可以立即安装",
    nowUpdate: "立即更新",
    downloadFailed: "下载失败，请重试或手动下载",
    startFailed: "启动下载失败，请重试或手动下载",
    autoUpdateFailed: "自动更新失败",
    openOfficialSite: "前往官网更新",
    manualFallbackHint: "自动更新失败后，可前往官网下载安装最新版本。",
    noDownloadUrl: "未找到适合当前系统的安装包，请手动下载",
    installConfirmTitle: "安装更新",
    installConfirmContent: "是否关闭应用并安装更新？",
    manualInstallTip: "如果关闭应用后没有正常弹出安装程序，请至下载文件夹查找文件并手动打开。",
    yesInstall: "立即安装",
    noThanks: "稍后安装",
    fileLocation: "文件位置",
    copy: "复制路径",
    copySuccess: "路径已复制到剪贴板",
    copyFailed: "复制失败",
    backgroundDownload: "后台下载"
  },
  disclaimer: {
    title: "使用须知",
    warning: "本应用为开发测试版本，功能尚不完善，可能存在较多问题和 Bug，仅供学习交流使用。",
    item1: "本应用仅供个人学习、研究和技术交流使用，请勿用于任何商业用途。",
    item2: "请在下载后 24 小时内删除，如需长期使用请支持正版音乐服务。",
    item3: "使用本应用即表示您理解并承担相关风险，开发者不对任何损失负责。",
    agree: "我已阅读并同意",
    disagree: "不同意并退出"
  },
  donate: {
    title: "支持开发者",
    subtitle: "您的支持是我前进的动力",
    tip: "捐赠完全自愿，不捐赠也可以正常使用所有功能，感谢您的理解与支持！",
    wechat: "微信",
    alipay: "支付宝",
    wechatQR: "微信收款码",
    alipayQR: "支付宝收款码",
    scanTip: "请使用手机扫描上方二维码进行捐赠",
    enterApp: "进入应用",
    noForce: "不强制捐赠，点击即可进入"
  },
  coffee: {
    title: "请我喝咖啡",
    alipay: "支付宝",
    wechat: "微信支付",
    alipayQR: "支付宝收款码",
    wechatQR: "微信收款码",
    coffeeDesc: "一杯咖啡，一份支持",
    coffeeDescLinkText: "查看更多",
    groupText: "微信公众号：AlgerMusic",
    messages: {
      copySuccess: "已复制到剪贴板"
    },
    donateList: "请我喝咖啡"
  },
  playlistType: {
    title: "歌单分类",
    showAll: "显示全部",
    hide: "隐藏一些"
  },
  recommendAlbum: {
    title: "最新专辑"
  },
  recommendSinger: {
    title: "每日推荐",
    songlist: "每日推荐列表"
  },
  recommendSonglist: {
    title: "本周最热音乐",
    empty: "暂无推荐歌单"
  },
  dailyRecommend: {
    title: "每日推荐",
    badge: "推荐",
    empty: "暂无推荐歌曲",
    intelligenceHint: "开启心动模式，发现更多喜欢的音乐"
  },
  recommendMV: {
    title: "推荐MV"
  },
  newAlbum: {
    title: "专辑",
    empty: "暂无新专辑"
  },
  recommendNewMusic: {
    title: "新歌速递"
  },
  privateContent: {
    title: "独家放送"
  },
  djProgram: {
    title: "推荐电台"
  },
  homeHero: {
    dailyRecommend: "每日推荐",
    songs: "首",
    playNow: "立即播放",
    intelligenceMode: "心动模式",
    intelligenceModeOn: "心动中",
    intelligenceModeDesc: "开启智能推荐播放",
    intelligenceModeActiveDesc: "根据你的喜好智能推荐",
    startIntelligence: "开启心动",
    stopIntelligence: "关闭心动",
    playing: "播放中",
    toplistDesc: "热门榜单",
    mvDesc: "音乐视频",
    playlistDesc: "精选歌单",
    personalFm: "私人FM",
    discoverMusic: "发现新音乐",
    personalFmDesc: "根据你的喜好推荐",
    recentPlays: "最近播放",
    viewAll: "查看全部",
    followedArtists: "关注歌手",
    newSongs: "首新歌",
    fromFollowedArtists: "来自你关注的歌手",
    recommendNewMusic: "推荐新音乐",
    newSongExpress: "新歌速递",
    discoverNewReleases: "发现最新发行的好歌",
    hotPlaylists: "精选歌单",
    hotArtists: "热门歌手",
    hotArtistsTitle: "热门艺人",
    hotArtistsDesc: "当下最受欢迎的歌手",
    fmTrash: "不喜欢",
    fmNext: "下一首",
    quickNav: {
      myFavorite: "我的收藏",
      playHistory: "播放历史",
      myProfile: "我的主页",
      toplist: "排行榜"
    }
  },
  searchBar: {
    login: "登录",
    toLogin: "去登录",
    logout: "退出登录",
    set: "设置",
    theme: "主题",
    restart: "重启",
    refresh: "刷新",
    currentVersion: "当前版本",
    searchPlaceholder: "搜索点什么吧...",
    zoom: "页面缩放",
    zoom100: "标准缩放100%",
    resetZoom: "点击重置缩放",
    zoomDefault: "标准缩放",
    tabPlaylist: "播放列表",
    tabMv: "MV",
    tabCharts: "排行榜",
    cancelSearch: "取消",
    intelligenceMode: "心动模式",
    exitIntelligence: "退出心动模式"
  },
  titleBar: {
    closeTitle: "请选择关闭方式",
    minimizeToTray: "最小化到托盘",
    exitApp: "退出应用",
    rememberChoice: "记住我的选择",
    closeApp: "关闭应用"
  },
  userPlayList: {
    title: "{name}的常听"
  },
  musicList: {
    searchSongs: "搜索歌曲",
    noSearchResults: "没有找到相关歌曲",
    switchToNormal: "切换到默认布局",
    switchToCompact: "切换到紧凑布局",
    playAll: "播放全部",
    collect: "收藏",
    collectSuccess: "收藏成功",
    cancelCollectSuccess: "取消收藏成功",
    operationFailed: "操作失败",
    cancelCollect: "取消收藏",
    addToPlaylist: "添加到播放列表",
    addToPlaylistSuccess: "添加到播放列表成功",
    songsAlreadyInPlaylist: "歌曲已存在于播放列表中",
    locateCurrent: "定位当前播放",
    historyRecommend: "历史日推",
    fetchDatesFailed: "获取日期列表失败",
    fetchSongsFailed: "获取歌曲列表失败",
    noSongs: "暂无歌曲"
  },
  playlist: {
    import: {
      button: "歌单导入",
      title: "歌单导入",
      description: "支持通过元数据/文字/链接三种方式导入歌单",
      linkTab: "链接导入",
      textTab: "文字导入",
      localTab: "元数据导入",
      linkPlaceholder: "请输入歌单链接，每行一个",
      textPlaceholder: "请输入歌曲信息，格式为：歌曲名 歌手名",
      localPlaceholder: "请输入JSON格式的歌曲元数据",
      linkTips: "支持的链接来源：",
      linkTip1: "将歌单分享到微信/微博/QQ后复制链接",
      linkTip2: "直接复制歌单/个人主页链接",
      linkTip3: "直接复制文章链接",
      textTips: "请输入歌曲信息，每行一首歌",
      textFormat: "格式：歌曲名 歌手名",
      localTips: "请添加歌曲元数据",
      localFormat: "格式示例：",
      songNamePlaceholder: "歌曲名称",
      artistNamePlaceholder: "艺术家名称",
      albumNamePlaceholder: "专辑名称",
      addSongButton: "添加歌曲",
      addLinkButton: "添加链接",
      options: "选项",
      importToStarPlaylist: "导入到我喜欢的音乐",
      playlistNamePlaceholder: "请输入歌单名称",
      importButton: "开始导入",
      emptyLinkWarning: "请输入歌单链接",
      emptyTextWarning: "请输入歌曲信息",
      emptyLocalWarning: "请输入歌曲元数据",
      invalidJsonFormat: "JSON格式不正确",
      importSuccess: "导入任务创建成功",
      importFailed: "导入失败",
      importStatus: "导入状态",
      refresh: "刷新",
      taskId: "任务ID",
      status: "状态",
      successCount: "成功数量",
      failReason: "失败原因",
      unknownError: "未知错误",
      statusPending: "等待处理",
      statusProcessing: "处理中",
      statusSuccess: "导入成功",
      statusFailed: "导入失败",
      statusUnknown: "未知状态",
      taskList: "任务列表",
      taskListTitle: "导入任务列表",
      action: "操作",
      select: "选择",
      fetchTaskListFailed: "获取任务列表失败",
      noTasks: "暂无导入任务",
      clearTasks: "清除任务",
      clearTasksConfirmTitle: "确认清除",
      clearTasksConfirmContent: "确定要清除所有导入任务记录吗？此操作不可恢复。",
      confirm: "确认",
      cancel: "取消",
      clearTasksSuccess: "任务列表已清除",
      clearTasksFailed: "清除任务列表失败"
    }
  },
  settings: "设置",
  user: "用户",
  toplist: "排行榜",
  history: "收藏历史",
  list: "歌单",
  mv: "MV",
  home: "首页",
  search: "搜索",
  album: "专辑",
  localMusic: "本地音乐",
  pages: {
    toplist: {
      desc: "最具权威的音乐榜单，发现当下最热门的音乐"
    },
    mv: {
      desc: "探索精彩视频内容",
      loadingMore: "加载更多中...",
      noMore: "— 已加载全部内容 —",
      area: {
        all: "全部",
        mainland: "内地",
        hktw: "港台",
        western: "欧美",
        japan: "日本",
        korea: "韩国"
      }
    },
    list: {
      desc: "发现更多好听的歌单",
      dailyRecommend: "每日推荐"
    },
    search: {
      desc: "探索当下最热门的搜索趋势"
    },
    album: {
      area: {
        all: "全部",
        chinese: "华语",
        western: "欧美",
        korea: "韩国",
        japan: "日本"
      }
    }
  }
};
const __vite_glob_0_47 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: comp$1
}, Symbol.toStringTag, { value: "Module" }));
const donation$1 = {
  description: "您的捐赠将用于支持开发和维护工作，包括但不限于服务器维护、域名续费等。",
  message: "留言时可留下您的邮箱或 github名称。",
  refresh: "刷新列表",
  toDonateList: "请我喝咖啡",
  noMessage: "暂无留言",
  title: "捐赠列表"
};
const __vite_glob_0_48 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: donation$1
}, Symbol.toStringTag, { value: "Module" }));
const download$1 = {
  title: "下载管理",
  localMusic: "本地音乐",
  count: "共 {count} 首歌曲",
  clearAll: "清空记录",
  settings: "设置",
  tabs: {
    downloading: "下载中",
    downloaded: "已下载"
  },
  empty: {
    noTasks: "暂无下载任务",
    noDownloaded: "暂无已下载歌曲",
    noDownloadedHint: "去下载你喜欢的歌曲吧"
  },
  progress: {
    total: "总进度: {progress}%"
  },
  status: {
    downloading: "下载中",
    completed: "已完成",
    failed: "失败",
    unknown: "未知"
  },
  artist: {
    unknown: "未知歌手"
  },
  delete: {
    title: "删除确认",
    message: '确定要删除歌曲 "{filename}" 吗？此操作不可恢复。',
    confirm: "确定删除",
    cancel: "取消",
    success: "删除成功",
    failed: "删除失败",
    fileNotFound: "文件不存在或已被移动，已从记录中移除",
    recordRemoved: "文件删除失败，但已从记录中移除"
  },
  clear: {
    title: "清空下载记录",
    message: "确定要清空所有下载记录吗？此操作不会删除已下载的音乐文件，但将清空所有记录。",
    confirm: "确定清空",
    cancel: "取消",
    success: "下载记录已清空",
    failed: "清空下载记录失败"
  },
  message: {
    downloadComplete: "{filename} 下载完成",
    downloadFailed: "{filename} 下载失败: {error}"
  },
  loading: "加载中...",
  playStarted: "开始播放: {name}",
  playFailed: "播放失败: {name}",
  path: {
    copy: "复制路径",
    copied: "路径已复制到剪贴板",
    copyFailed: "复制路径失败"
  },
  settingsPanel: {
    title: "下载设置",
    path: "下载位置",
    pathDesc: "设置音乐文件下载保存的位置",
    pathPlaceholder: "请选择下载路径",
    noPathSelected: "请先选择下载路径",
    select: "选择文件夹",
    open: "打开文件夹",
    saveLyric: "单独保存歌词文件",
    saveLyricDesc: "下载歌曲时同时保存一份 .lrc 歌词文件",
    fileFormat: "文件名格式",
    fileFormatDesc: "设置下载音乐时的文件命名格式",
    customFormat: "自定义格式",
    separator: "分隔符",
    separators: {
      dash: "空格-空格",
      underscore: "下划线",
      space: "空格"
    },
    dragToArrange: "拖动排序或使用箭头按钮调整顺序：",
    formatVariables: "可用变量",
    preview: "预览效果：",
    saveSuccess: "下载设置已保存",
    presets: {
      songArtist: "歌曲名 - 歌手名",
      artistSong: "歌手名 - 歌曲名",
      songOnly: "仅歌曲名"
    },
    components: {
      songName: "歌曲名",
      artistName: "歌手名",
      albumName: "专辑名"
    }
  }
};
const __vite_glob_0_49 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: download$1
}, Symbol.toStringTag, { value: "Module" }));
const favorite$1 = {
  title: "我的收藏",
  count: "共 {count} 首",
  batchDownload: "批量下载",
  download: "下载 ({count})",
  emptyTip: "还没有收藏歌曲",
  downloadSuccess: "下载完成",
  downloadFailed: "下载失败",
  downloading: "正在下载中，请稍候...",
  selectSongsFirst: "请先选择要下载的歌曲",
  descending: "降",
  ascending: "升"
};
const __vite_glob_0_50 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: favorite$1
}, Symbol.toStringTag, { value: "Module" }));
const history$1 = {
  title: "播放历史",
  heatmapTitle: "热力图",
  playCount: "{count}",
  getHistoryFailed: "获取历史记录失败",
  categoryTabs: {
    songs: "歌曲",
    playlists: "歌单",
    albums: "专辑",
    podcasts: "播客"
  },
  podcastTabs: {
    episodes: "节目",
    radios: "电台"
  },
  tabs: {
    all: "全部记录",
    local: "本地记录",
    cloud: "云端记录"
  },
  getCloudRecordFailed: "获取云端记录失败",
  needLogin: "请使用cookie登录以查看云端记录",
  merging: "正在合并记录...",
  noDescription: "暂无描述",
  noData: "暂无记录",
  heatmap: {
    title: "播放热力图",
    loading: "正在加载数据...",
    unit: "次播放",
    footerText: "鼠标悬停查看详细信息",
    playCount: "播放 {count} 次",
    topSongs: "当天热门歌曲",
    times: "次",
    totalPlays: "总播放次数",
    activeDays: "活跃天数",
    noData: "暂无播放记录",
    colorTheme: "配色方案",
    colors: {
      green: "绿色",
      blue: "蓝色",
      orange: "橙色",
      purple: "紫色",
      red: "红色"
    },
    mostPlayedSong: "播放最多的歌曲",
    mostActiveDay: "最活跃的一天",
    latestNightSong: "最晚播放的歌曲"
  }
};
const __vite_glob_0_51 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: history$1
}, Symbol.toStringTag, { value: "Module" }));
const localMusic$1 = {
  title: "本地音乐",
  scanFolder: "扫描文件夹",
  removeFolder: "移除文件夹",
  scanning: "正在扫描...",
  scanComplete: "扫描完成",
  playAll: "播放全部",
  search: "搜索本地音乐",
  emptyState: "暂无本地音乐，请先选择文件夹进行扫描",
  fileNotFound: "文件不存在或已被移动",
  rescan: "重新扫描",
  songCount: "{count} 首歌曲"
};
const __vite_glob_0_52 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: localMusic$1
}, Symbol.toStringTag, { value: "Module" }));
const login$1 = {
  title: {
    qr: "扫码登录",
    phone: "手机号登录",
    cookie: "Cookie登录",
    uid: "UID登录"
  },
  qrTip: "使用APP扫码登录",
  phoneTip: "使用账号登录",
  tokenTip: "输入有效的音乐Cookie即可登录",
  uidTip: "输入用户ID快速登录",
  placeholder: {
    phone: "手机号",
    password: "密码",
    cookie: "请输入音乐Cookie（token）",
    uid: "请输入用户ID（UID）"
  },
  button: {
    login: "登录",
    switchToQr: "扫码登录",
    switchToPhone: "手机号登录",
    switchToToken: "使用Cookie登录",
    switchToUid: "UID登录",
    backToQr: "返回二维码登录",
    cookieLogin: "Cookie登录",
    autoGetCookie: "自动获取Cookie",
    refresh: "点击刷新",
    refreshing: "刷新中...",
    refreshQr: "刷新二维码"
  },
  message: {
    loginSuccess: "登录成功",
    loginFailed: "登录失败",
    tokenLoginSuccess: "Cookie登录成功",
    uidLoginSuccess: "UID登录成功",
    loadError: "加载登录信息时出错",
    qrCheckError: "检查二维码状态时出错",
    tokenRequired: "请输入Cookie",
    tokenInvalid: "Cookie无效，请检查后重试",
    uidRequired: "请输入用户ID",
    uidInvalid: "用户ID无效或用户不存在",
    uidLoginFailed: "UID登录失败，请检查用户ID是否正确",
    phoneRequired: "请输入手机号",
    passwordRequired: "请输入密码",
    phoneLoginFailed: "手机号登录失败，请检查手机号和密码是否正确",
    autoGetCookieSuccess: "自动获取Cookie成功",
    autoGetCookieFailed: "自动获取Cookie失败",
    autoGetCookieTip: "将打开音乐登录页面，请完成登录后关闭窗口",
    qrCheckFailed: "检查二维码状态失败，请刷新重试",
    qrLoading: "正在加载二维码...",
    qrExpired: "二维码已过期，请点击刷新",
    qrExpiredShort: "二维码已过期",
    qrExpiredWarning: "二维码已过期，请点击刷新获取新的二维码",
    qrScanned: "已扫码，请在手机上确认登录",
    qrScannedShort: "已扫码",
    qrScannedInfo: "已扫码，请在手机上确认登录",
    qrConfirmed: "登录成功，正在跳转...",
    qrGenerating: "正在生成二维码..."
  },
  qrTitle: "扫码登录",
  uidWarning: "注意：UID登录仅用于查看用户公开信息，无法访问需要登录权限的功能"
};
const __vite_glob_0_53 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: login$1
}, Symbol.toStringTag, { value: "Module" }));
const player$1 = {
  nowPlaying: "正在播放",
  playlist: "播放列表",
  lyrics: "歌词",
  previous: "上一个",
  play: "播放",
  pause: "暂停",
  next: "下一个",
  volumeUp: "音量增加",
  volumeDown: "音量减少",
  mute: "静音",
  unmute: "取消静音",
  songNum: "歌曲总数：{num}",
  addCorrection: "提前 {num} 秒",
  subtractCorrection: "延迟 {num} 秒",
  playFailed: "当前歌曲播放失败，播放下一首",
  parseFailedPlayNext: "歌曲解析失败，播放下一首",
  consecutiveFailsError: "播放遇到错误，可能是网络波动或解析源失效，请切换播放列表或稍后重试",
  playMode: {
    sequence: "顺序播放",
    loop: "单曲循环",
    random: "随机播放"
  },
  fullscreen: {
    enter: "全屏",
    exit: "退出全屏"
  },
  close: "关闭",
  modeHint: {
    single: "单曲循环",
    list: "自动播放下一个"
  },
  lrc: {
    noLrc: "暂无歌词, 请欣赏",
    noAutoScroll: "本歌词不支持自动滚动"
  },
  reparse: {
    title: "选择解析音源",
    desc: "点击音源直接进行解析，下次播放此歌曲时将使用所选音源",
    success: "重新解析成功",
    failed: "重新解析失败",
    warning: "请选择一个音源",
    bilibiliNotSupported: "B站视频不支持重新解析",
    processing: "解析中...",
    clear: "清除自定义音源",
    customApiFailed: "自定义API解析失败，正在尝试使用内置音源...",
    customApiError: "自定义API请求出错，正在尝试使用内置音源..."
  },
  playBar: {
    expand: "展开歌词",
    collapse: "收起歌词",
    like: "喜欢",
    lyric: "歌词",
    noSongPlaying: "没有正在播放的歌曲",
    eq: "均衡器",
    playList: "播放列表",
    reparse: "重新解析",
    playMode: {
      sequence: "顺序播放",
      loop: "循环播放",
      random: "随机播放"
    },
    play: "开始播放",
    pause: "暂停播放",
    prev: "上一首",
    next: "下一首",
    volume: "音量",
    favorite: "已收藏{name}",
    unFavorite: "已取消收藏{name}",
    miniPlayBar: "迷你播放栏",
    playbackSpeed: "播放速度",
    advancedControls: "更多设置",
    intelligenceMode: {
      title: "心动模式",
      needCookieLogin: "请使用 Cookie 方式登录后使用心动模式",
      noFavoritePlaylist: "未找到我喜欢的音乐歌单",
      noLikedSongs: "您还没有喜欢的歌曲",
      loading: "正在加载心动模式",
      success: "已加载 {count} 首歌曲",
      failed: "获取心动模式列表失败",
      error: "心动模式播放出错"
    }
  },
  eq: {
    title: "均衡器",
    reset: "重置",
    on: "开启",
    off: "关闭",
    bass: "低音",
    midrange: "中音",
    treble: "高音",
    presets: {
      flat: "平坦",
      pop: "流行",
      rock: "摇滚",
      classical: "古典",
      jazz: "爵士",
      electronic: "电子",
      hiphop: "嘻哈",
      rb: "R&B",
      metal: "金属",
      vocal: "人声",
      dance: "舞曲",
      acoustic: "原声",
      custom: "自定义"
    }
  },
  // 播放器设置
  settings: {
    title: "播放设置",
    playbackSpeed: "播放速度"
  },
  // 定时关闭功能相关
  sleepTimer: {
    title: "定时关闭",
    cancel: "取消定时",
    timeMode: "按时间关闭",
    songsMode: "按歌曲数关闭",
    playlistEnd: "播放完列表后关闭",
    afterPlaylist: "播放完列表后关闭",
    activeUntilEnd: "播放至列表结束",
    minutes: "分钟",
    hours: "小时",
    songs: "首歌",
    set: "设置",
    timerSetSuccess: "已设置{minutes}分钟后关闭",
    songsSetSuccess: "已设置播放{songs}首歌后关闭",
    playlistEndSetSuccess: "已设置播放完列表后关闭",
    timerCancelled: "已取消定时关闭",
    timerEnded: "定时关闭已触发",
    playbackStopped: "音乐播放已停止",
    minutesRemaining: "剩余{minutes}分钟",
    songsRemaining: "剩余{count}首歌"
  },
  playList: {
    clearAll: "清空播放列表",
    alreadyEmpty: "播放列表已经为空",
    cleared: "已清空播放列表",
    empty: "播放列表为空",
    clearConfirmTitle: "清空播放列表",
    clearConfirmContent: "这将清空所有播放列表中的歌曲并停止当前播放。是否继续？"
  }
};
const __vite_glob_0_54 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: player$1
}, Symbol.toStringTag, { value: "Module" }));
const podcast$1 = {
  podcast: "播客",
  mySubscriptions: "我的订阅",
  discover: "发现",
  categories: "分类",
  todayPerfered: "今日优选",
  recommended: "推荐电台",
  hotRanking: "热门榜",
  newRanking: "新晋榜",
  subscribeCount: "订阅",
  programCount: "期节目",
  subscribe: "订阅",
  subscribed: "已订阅",
  unsubscribe: "取消订阅",
  unsubscribed: "已取消订阅",
  subscribeSuccess: "订阅成功",
  unsubscribeFailed: "取消订阅失败",
  subscribeFailed: "订阅失败",
  radioDetail: "电台详情",
  programList: "节目列表",
  playProgram: "播放节目",
  recentPlayed: "最近播放",
  listeners: "收听",
  noSubscriptions: "暂无订阅",
  goDiscover: "去发现播客",
  searchPodcast: "搜索播客",
  category: "分类",
  all: "全部",
  dj: "主播",
  episodes: "期",
  playAll: "播放全部",
  popularCategories: "热门分类",
  allCategories: "全部分类",
  categoryRadios: "分类电台",
  exploreCategoryRadios: "探索更多精彩电台",
  hotRadios: "热门电台",
  noCategoryRadios: "该分类暂无电台",
  searchPlaceholder: "搜索播客、电台节目...",
  searchResults: "搜索结果"
};
const __vite_glob_0_55 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: podcast$1
}, Symbol.toStringTag, { value: "Module" }));
const search$1 = {
  title: {
    hotSearch: "热搜列表",
    searchList: "搜索列表",
    searchHistory: "搜索历史"
  },
  button: {
    clear: "清空",
    back: "返回",
    playAll: "播放列表"
  },
  loading: {
    more: "加载中...",
    failed: "搜索失败",
    searching: "搜索中..."
  },
  noMore: "没有更多了",
  error: {
    searchFailed: "搜索失败"
  },
  search: {
    single: "单曲",
    album: "专辑",
    playlist: "歌单",
    mv: "MV",
    djradio: "电台",
    bilibili: "B站"
  },
  history: "搜索历史",
  hot: "热门搜索",
  suggestions: "搜索建议"
};
const __vite_glob_0_56 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: search$1
}, Symbol.toStringTag, { value: "Module" }));
const settings$1 = {
  theme: "主题",
  language: "语言",
  regard: "关于",
  logout: "退出登录",
  sections: {
    basic: "基础设置",
    playback: "播放设置",
    application: "应用设置",
    network: "网络设置",
    system: "系统管理",
    donation: "捐赠支持",
    about: "关于"
  },
  basic: {
    themeMode: "主题模式",
    themeModeDesc: "切换日间/夜间主题",
    autoTheme: "跟随系统",
    manualTheme: "手动切换",
    language: "语言设置",
    languageDesc: "切换显示语言",
    tokenManagement: "Cookie管理",
    tokenManagementDesc: "管理音乐登录Cookie",
    tokenStatus: "当前Cookie状态",
    tokenSet: "已设置",
    tokenNotSet: "未设置",
    setToken: "设置Cookie",
    modifyToken: "修改Cookie",
    clearToken: "清除Cookie",
    font: "字体设置",
    fontDesc: "选择字体，优先使用排在前面的字体",
    fontScope: {
      global: "全局",
      lyric: "仅歌词"
    },
    animation: "动画速度",
    animationDesc: "是否开启动画",
    animationSpeed: {
      slow: "极慢",
      normal: "正常",
      fast: "极快"
    },
    fontPreview: {
      title: "字体预览",
      chinese: "中文",
      english: "English",
      japanese: "日本語",
      korean: "한국어",
      chineseText: "静夜思 床前明月光 疑是地上霜",
      englishText: "The quick brown fox jumps over the lazy dog",
      japaneseText: "あいうえお かきくけこ さしすせそ",
      koreanText: "가나다라마 바사아자차 카타파하"
    },
    gpuAcceleration: "GPU加速",
    gpuAccelerationDesc: "启用或禁用硬件加速，可以提高渲染性能但可能会增加GPU负载",
    gpuAccelerationRestart: "更改GPU加速设置需要重启应用后生效",
    gpuAccelerationChangeSuccess: "GPU加速设置已更新，重启应用后生效",
    gpuAccelerationChangeError: "GPU加速设置更新失败",
    tabletMode: "平板模式",
    tabletModeDesc: "启用后将在移动设备上使用PC样式界面，适合平板等大屏设备"
  },
  playback: {
    quality: "音质设置",
    qualityDesc: "选择音乐播放音质（不确保有效）",
    qualityOptions: {
      standard: "标准",
      higher: "较高",
      exhigh: "极高",
      lossless: "无损",
      hires: "Hi-Res",
      jyeffect: "高清环绕声",
      sky: "沉浸环绕声",
      dolby: "杜比全景声",
      jymaster: "超清母带"
    },
    musicSources: "音源设置",
    musicSourcesDesc: "选择音乐解析使用的音源平台",
    musicSourcesWarning: "至少需要选择一个音源平台",
    musicUnblockEnable: "启用音乐解析",
    musicUnblockEnableDesc: "开启后将尝试解析无法播放的音乐",
    configureMusicSources: "配置音源",
    selectedMusicSources: "已选音源：",
    noMusicSources: "未选择音源",
    gdmusicInfo: "GD音乐台可自动解析多个平台音源，自动选择最佳结果",
    autoPlay: "自动播放",
    autoPlayDesc: "重新打开应用时是否自动继续播放",
    audioDevice: "音频输出设备",
    audioDeviceDesc: "选择音频输出设备，如扬声器、耳机或蓝牙设备",
    testAudio: "测试",
    selectAudioDevice: "选择输出设备",
    showStatusBar: "是否显示状态栏控制功能",
    showStatusBarContent: "可以在您的mac状态栏显示音乐控制功能(重启后生效)",
    fallbackParser: "GD音乐台(music.gdstudio.xyz)设置",
    fallbackParserDesc: "GD音乐台将自动尝试多个音乐平台进行解析，无需额外配置。优先级高于其他解析方式，但是请求可能较慢。感谢（music.gdstudio.xyz）\n",
    parserGD: "GD 音乐台 (内置)",
    parserCustom: "自定义 API",
    // 音源标签
    sourceLabels: {
      migu: "migu",
      kugou: "kugou",
      kuwo: "kuwo",
      pyncmd: "pyncmd",
      qq: "qq",
      joox: "JOOX",
      bilibili: "Bilibili",
      gdmusic: "gdmusic",
      lxMusic: "lxMusic",
      custom: "自定义 API"
    },
    // 自定义API相关的提示
    customApi: {
      sectionTitle: "自定义 API 设置",
      importConfig: "导入 JSON 配置",
      currentSource: "当前音源",
      notImported: "尚未导入自定义音源。",
      importSuccess: "成功导入音源: {name}",
      importFailed: "导入失败: {message}",
      enableHint: "请先导入 JSON 配置文件才能启用",
      status: {
        imported: "已导入自定义音源",
        notImported: "未导入"
      }
    },
    lxMusic: {
      tabs: {
        sources: "音源选择",
        lxMusic: "落雪音源",
        customApi: "自定义API"
      },
      scripts: {
        title: "已导入的音源脚本",
        importLocal: "本地导入",
        importOnline: "在线导入",
        urlPlaceholder: "输入落雪音源脚本 URL",
        importBtn: "导入",
        empty: "暂无已导入的落雪音源",
        notConfigured: "未配置 (请去落雪音源Tab配置)",
        importHint: "导入兼容的自定义 API 插件以扩展音源",
        noScriptWarning: "请先导入落雪音源脚本",
        noSelectionWarning: "请先选择一个落雪音源",
        notFound: "音源不存在",
        switched: "已切换到音源: {name}",
        deleted: "已删除音源: {name}",
        enterUrl: "请输入脚本 URL",
        invalidUrl: "无效的 URL 格式",
        invalidScript: "无效的落雪音源脚本，未找到 globalThis.lx 相关代码",
        nameRequired: "名称不能为空",
        renameSuccess: "重命名成功"
      }
    }
  },
  application: {
    closeAction: "关闭行为",
    closeActionDesc: "选择关闭窗口时的行为",
    closeOptions: {
      ask: "每次询问",
      minimize: "最小化到托盘",
      close: "直接退出"
    },
    shortcut: "快捷键设置",
    shortcutDesc: "自定义全局快捷键",
    download: "下载管理",
    downloadDesc: "是否始终显示下载列表按钮",
    unlimitedDownload: "无限制下载",
    unlimitedDownloadDesc: "开启后将无限制下载音乐（可能出现下载失败的情况）, 默认限制 300 首",
    downloadPath: "下载目录",
    downloadPathDesc: "选择音乐文件的下载位置",
    remoteControl: "远程控制",
    remoteControlDesc: "设置远程控制功能"
  },
  network: {
    apiPort: "音乐API端口",
    apiPortDesc: "修改后需要重启应用",
    proxy: "代理设置",
    proxyDesc: "无法访问音乐时可以开启代理",
    proxyHost: "代理地址",
    proxyHostPlaceholder: "请输入代理地址",
    proxyPort: "代理端口",
    proxyPortPlaceholder: "请输入代理端口",
    realIP: "realIP设置",
    realIPDesc: "由于限制,此项目在国外使用会受到限制可使用realIP参数,传进国内IP解决",
    messages: {
      proxySuccess: "代理设置已保存，重启应用后生效",
      proxyError: "请检查输入是否正确",
      realIPSuccess: "真实IP设置已保存",
      realIPError: "请输入有效的IP地址"
    }
  },
  system: {
    cache: "缓存管理",
    cacheDesc: "清除缓存",
    diskCache: "磁盘缓存",
    diskCacheDesc: "将播放过的音乐与歌词缓存到本地磁盘，提升二次播放速度",
    cacheDirectory: "缓存目录",
    cacheDirectoryDesc: "自定义音乐与歌词缓存保存目录",
    selectDirectory: "选择目录",
    openDirectory: "打开目录",
    cacheMaxSize: "缓存上限",
    cacheMaxSizeDesc: "达到上限后将自动清理最旧缓存",
    cleanupPolicy: "清理策略",
    cleanupPolicyDesc: "达到缓存上限时的自动清理规则",
    cleanupPolicyOptions: {
      lru: "最近最少使用",
      fifo: "先进先出"
    },
    cacheStatus: "缓存状态",
    cacheStatusDesc: "已用 {used} / 上限 {limit}",
    cacheStatusDetail: "音乐 {musicCount} 首，歌词 {lyricCount} 首",
    manageDiskCache: "手动清理磁盘缓存",
    manageDiskCacheDesc: "按缓存类型进行清理",
    clearMusicCache: "清理音乐缓存",
    clearLyricCache: "清理歌词缓存",
    clearAllCache: "清理全部缓存",
    switchDirectoryMigrateTitle: "检测到已有缓存",
    switchDirectoryMigrateContent: "是否将旧目录缓存迁移到新目录？",
    switchDirectoryMigrateConfirm: "迁移",
    switchDirectoryDestroyTitle: "是否销毁旧缓存",
    switchDirectoryDestroyContent: "不迁移时，是否销毁旧目录缓存文件？",
    switchDirectoryDestroyConfirm: "销毁",
    switchDirectoryKeepOld: "保留旧缓存",
    cacheClearTitle: "请选择要清除的缓存类型：",
    cacheTypes: {
      history: {
        label: "播放历史",
        description: "清除播放过的歌曲记录"
      },
      favorite: {
        label: "收藏记录",
        description: "清除本地收藏的歌曲记录(不会影响云端收藏)"
      },
      user: {
        label: "用户数据",
        description: "清除登录信息和用户相关数据"
      },
      settings: {
        label: "应用设置",
        description: "清除应用的所有自定义设置"
      },
      downloads: {
        label: "下载记录",
        description: "清除下载历史记录(不会删除已下载的文件)"
      },
      resources: {
        label: "音乐资源",
        description: "清除已加载的音乐文件、歌词等资源缓存"
      },
      lyrics: {
        label: "歌词资源",
        description: "清除已加载的歌词资源缓存"
      }
    },
    restart: "重启",
    restartDesc: "重启应用",
    messages: {
      clearSuccess: "清除成功，部分设置在重启后生效",
      diskCacheClearSuccess: "磁盘缓存已清理",
      diskCacheClearFailed: "清理磁盘缓存失败",
      diskCacheStatsLoadFailed: "读取缓存状态失败",
      switchDirectorySuccess: "缓存目录已切换，旧缓存已保留",
      switchDirectoryFailed: "缓存目录切换失败",
      switchDirectoryMigrated: "缓存目录已切换，已迁移 {count} 个缓存文件",
      switchDirectoryDestroyed: "缓存目录已切换，已销毁 {count} 个旧缓存文件"
    }
  },
  about: {
    version: "版本",
    checkUpdate: "检查更新",
    checking: "检查中...",
    latest: "当前已是最新版本",
    hasUpdate: "发现新版本",
    gotoUpdate: "前往更新",
    manualUpdate: "官网更新",
    gotoGithub: "前往 Github",
    author: "作者",
    authorDesc: "algerkong 点个star🌟呗",
    messages: {
      checkError: "检查更新失败，请稍后重试"
    }
  },
  validation: {
    selectProxyProtocol: "请选择代理协议",
    proxyHost: "请输入代理地址",
    portNumber: "请输入有效的端口号(1-65535)"
  },
  lyricSettings: {
    title: "歌词设置",
    tabs: {
      display: "显示",
      interface: "界面",
      typography: "文字",
      background: "背景",
      mobile: "移动端"
    },
    pureMode: "纯净模式",
    hideCover: "隐藏封面",
    centerDisplay: "居中显示",
    showTranslation: "显示翻译",
    hideLyrics: "隐藏歌词",
    hidePlayBar: "隐藏播放栏",
    hideMiniPlayBar: "隐藏迷你播放栏",
    showMiniPlayBar: "显示迷你播放栏",
    backgroundTheme: "背景主题",
    themeOptions: {
      default: "默认",
      light: "亮色",
      dark: "暗色"
    },
    fontSize: "字体大小",
    fontSizeMarks: {
      small: "小",
      medium: "中",
      large: "大"
    },
    fontWeight: "字体粗细",
    fontWeightMarks: {
      thin: "细",
      normal: "常规",
      bold: "粗"
    },
    letterSpacing: "字间距",
    letterSpacingMarks: {
      compact: "紧凑",
      default: "默认",
      loose: "宽松"
    },
    lineHeight: "行高",
    lineHeightMarks: {
      compact: "紧凑",
      default: "默认",
      loose: "宽松"
    },
    contentWidth: "内容区宽度",
    mobileLayout: "移动端布局",
    layoutOptions: {
      default: "默认",
      ios: "iOS风格",
      android: "安卓风格"
    },
    mobileCoverStyle: "封面样式",
    coverOptions: {
      record: "唱片",
      square: "方形",
      full: "全屏"
    },
    lyricLines: "歌词行数",
    mobileUnavailable: "此设置仅在移动端可用",
    // 背景设置
    background: {
      useCustomBackground: "使用自定义背景",
      backgroundMode: "背景模式",
      modeOptions: {
        solid: "纯色",
        gradient: "渐变",
        image: "图片",
        css: "CSS"
      },
      solidColor: "选择颜色",
      presetColors: "预设颜色",
      customColor: "自定义颜色",
      gradientEditor: "渐变编辑器",
      gradientColors: "渐变颜色",
      gradientDirection: "渐变方向",
      directionOptions: {
        toBottom: "上到下",
        toRight: "左到右",
        toBottomRight: "左上到右下",
        angle45: "45度",
        toTop: "下到上",
        toLeft: "右到左"
      },
      addColor: "添加颜色",
      removeColor: "移除颜色",
      imageUpload: "上传图片",
      imagePreview: "图片预览",
      clearImage: "清除图片",
      imageBlur: "模糊度",
      imageBrightness: "明暗度",
      customCss: "自定义 CSS 样式",
      customCssPlaceholder: "输入 CSS 样式,如: background: linear-gradient(...)",
      customCssHelp: "支持任意 CSS background 属性",
      reset: "重置为默认",
      fileSizeLimit: "图片大小限制: 20MB",
      invalidImageFormat: "无效的图片格式",
      imageTooLarge: "图片过大,请选择小于 20MB 的图片"
    }
  },
  translationEngine: "歌詞翻譯引擎",
  translationEngineOptions: {
    none: "关闭",
    opencc: "OpenCC 繁化"
  },
  themeColor: {
    title: "歌词主题色",
    presetColors: "预设颜色",
    customColor: "自定义颜色",
    preview: "预览效果",
    previewText: "歌词效果",
    colorNames: {
      "spotify-green": "Spotify 绿",
      "apple-blue": "苹果蓝",
      "youtube-red": "YouTube 红",
      orange: "活力橙",
      purple: "神秘紫",
      pink: "樱花粉"
    },
    tooltips: {
      openColorPicker: "打开色板",
      closeColorPicker: "关闭色板"
    },
    placeholder: "#1db954"
  },
  shortcutSettings: {
    title: "快捷键设置",
    shortcut: "快捷键",
    shortcutDesc: "自定义快捷键",
    summaryReady: "当前快捷键配置可保存",
    summaryRecording: "正在录制新的快捷键组合",
    summaryBlocked: "存在冲突或无效项，请先修正",
    platformHintMac: "macOS 下 CommandOrControl 会显示为 Cmd",
    platformHintWindows: "Windows 下 CommandOrControl 会显示为 Ctrl",
    platformHintLinux: "Linux 下 CommandOrControl 会显示为 Ctrl",
    platformHintGeneric: "不同系统下 CommandOrControl 会自动适配",
    enabledCount: "已启用",
    recordingTip: "点击快捷键框后按下组合键，Esc 取消，Delete 可禁用该项",
    shortcutConflict: "快捷键冲突",
    inputPlaceholder: "点击输入快捷键",
    clickToRecord: "点击后按下组合键",
    recording: "录制中...",
    resetShortcuts: "恢复默认",
    restoreSingle: "恢复",
    disableAll: "全部禁用",
    enableAll: "全部启用",
    groups: {
      playback: "播放控制",
      sound: "音量与收藏",
      window: "窗口控制"
    },
    togglePlay: "播放/暂停",
    togglePlayDesc: "切换当前歌曲播放状态",
    prevPlay: "上一首",
    prevPlayDesc: "切换到上一首歌曲",
    nextPlay: "下一首",
    nextPlayDesc: "切换到下一首歌曲",
    volumeUp: "音量增加",
    volumeUpDesc: "提高播放器音量",
    volumeDown: "音量减少",
    volumeDownDesc: "降低播放器音量",
    toggleFavorite: "收藏/取消收藏",
    toggleFavoriteDesc: "收藏或取消当前歌曲",
    toggleWindow: "显示/隐藏窗口",
    toggleWindowDesc: "快速显示或隐藏主窗口",
    scopeGlobal: "全局",
    scopeApp: "应用内",
    enabled: "启用",
    disabled: "禁用",
    issueInvalid: "组合无效",
    issueReserved: "系统保留",
    registrationWarningTitle: "以下快捷键未能注册，请更换组合后重试",
    registrationOccupied: "被系统或其他应用占用",
    registrationInvalid: "键位格式无效",
    messages: {
      resetSuccess: "已恢复默认快捷键，请记得保存",
      conflict: "存在冲突的快捷键，请重新设置",
      saveSuccess: "快捷键设置已保存",
      saveError: "保存快捷键失败，请重试",
      saveValidationError: "快捷键校验未通过，请检查后重试",
      partialRegistered: "已保存，但部分全局快捷键未注册成功",
      cancelEdit: "已取消修改",
      clearToDisable: "已禁用该快捷键",
      invalidShortcut: "快捷键无效，请输入有效组合",
      disableAll: "已禁用所有快捷键，请记得保存",
      enableAll: "已启用所有快捷键，请记得保存"
    }
  },
  remoteControl: {
    title: "远程控制",
    enable: "启用远程控制",
    port: "服务端口",
    allowedIps: "允许的IP地址",
    addIp: "添加IP",
    emptyListHint: "空列表表示允许所有IP访问",
    saveSuccess: "远程控制设置已保存",
    accessInfo: "远程控制访问地址:"
  },
  cookie: {
    title: "Cookie设置",
    description: "请输入音乐的Cookie：",
    placeholder: "请粘贴完整的Cookie...",
    help: {
      format: 'Cookie通常以 "MUSIC_U=" 开头',
      source: "可以从浏览器开发者工具的网络请求中获取",
      storage: "Cookie设置后将自动保存到本地存储"
    },
    action: {
      save: "保存Cookie",
      paste: "粘贴",
      clear: "清空"
    },
    validation: {
      required: "请输入Cookie",
      format: "Cookie格式可能不正确，请检查是否包含MUSIC_U"
    },
    message: {
      saveSuccess: "Cookie保存成功",
      saveError: "Cookie保存失败",
      pasteSuccess: "粘贴成功",
      pasteError: "粘贴失败，请手动复制"
    },
    info: {
      length: "当前长度：{length} 字符"
    }
  }
};
const __vite_glob_0_57 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: settings$1
}, Symbol.toStringTag, { value: "Module" }));
const songItem$1 = {
  menu: {
    play: "播放",
    playNext: "下一首播放",
    download: "下载歌曲",
    downloadLyric: "下载歌词",
    addToPlaylist: "添加到歌单",
    favorite: "喜欢",
    unfavorite: "取消喜欢",
    removeFromPlaylist: "从歌单中删除",
    dislike: "不喜欢",
    undislike: "取消不喜欢"
  },
  message: {
    downloading: "正在下载中，请稍候...",
    downloadFailed: "下载失败",
    downloadQueued: "已加入下载队列",
    addedToNextPlay: "已添加到下一首播放",
    getUrlFailed: "获取音乐下载地址失败，请检查是否登录",
    noLyric: "该歌曲暂无歌词",
    lyricDownloaded: "歌词下载成功",
    lyricDownloadFailed: "歌词下载失败"
  },
  dialog: {
    dislike: {
      title: "提示！",
      content: "确认不喜欢这首歌吗？再次进入将从每日推荐中排除。",
      positiveText: "不喜欢",
      negativeText: "取消"
    }
  }
};
const __vite_glob_0_58 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: songItem$1
}, Symbol.toStringTag, { value: "Module" }));
const user$1 = {
  profile: {
    followers: "粉丝",
    following: "关注",
    level: "等级"
  },
  playlist: {
    created: "创建的歌单",
    mine: "我创建的",
    trackCount: "{count}首",
    playCount: "播放{count}次"
  },
  tabs: {
    created: "创建",
    favorite: "收藏",
    album: "专辑"
  },
  ranking: {
    title: "听歌排行",
    playCount: "{count}次"
  },
  follow: {
    title: "关注列表",
    viewPlaylist: "查看歌单",
    noFollowings: "暂无关注",
    loadMore: "加载更多",
    noSignature: "这个家伙很懒，什么都没留下",
    userFollowsTitle: "的关注",
    myFollowsTitle: "我的关注"
  },
  follower: {
    title: "粉丝列表",
    noFollowers: "暂无粉丝",
    loadMore: "加载更多",
    userFollowersTitle: "的粉丝",
    myFollowersTitle: "我的粉丝"
  },
  detail: {
    playlists: "歌单",
    records: "听歌排行",
    noPlaylists: "暂无歌单",
    noRecords: "暂无听歌记录",
    artist: "歌手",
    noSignature: "这个人很懒，什么都没留下",
    invalidUserId: "用户ID无效",
    noRecordPermission: "{name}不让你看听歌排行"
  },
  message: {
    loadFailed: "加载用户页面失败",
    deleteSuccess: "删除成功",
    deleteFailed: "删除失败"
  }
};
const __vite_glob_0_59 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: user$1
}, Symbol.toStringTag, { value: "Module" }));
const artist = {
  hotSongs: "熱門歌曲",
  albums: "專輯",
  description: "藝人介紹"
};
const __vite_glob_0_60 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: artist
}, Symbol.toStringTag, { value: "Module" }));
const common$1 = {
  play: "播放",
  next: "下一首",
  previous: "上一首",
  volume: "音量",
  settings: "設定",
  search: "搜尋",
  loading: "載入中...",
  loadingMore: "載入更多...",
  alipay: "支付寶",
  wechat: "微信支付",
  on: "開啟",
  off: "關閉",
  show: "顯示",
  hide: "隱藏",
  confirm: "確認",
  cancel: "取消",
  clear: "清除",
  configure: "設定",
  open: "開啟",
  modify: "修改",
  success: "操作成功",
  error: "操作失敗",
  warning: "警告",
  info: "提示",
  save: "儲存",
  delete: "刪除",
  refresh: "重新整理",
  retry: "重試",
  reset: "重設",
  loadFailed: "載入失敗",
  noData: "暫無資料",
  back: "返回",
  copySuccess: "已複製到剪貼簿",
  copyFailed: "複製失敗",
  validation: {
    required: "此項為必填",
    invalidInput: "輸入無效",
    selectRequired: "請選擇一個選項",
    numberRange: "請輸入 {min} 到 {max} 之間的數字"
  },
  viewMore: "查看更多",
  noMore: "沒有更多了",
  selectAll: "全選",
  playAll: "播放全部",
  expand: "展開",
  collapse: "收合",
  songCount: "{count}首",
  language: "語言",
  today: "今天",
  yesterday: "昨天",
  tray: {
    show: "顯示",
    quit: "退出",
    playPause: "播放/暫停",
    prev: "上一首",
    next: "下一首",
    pause: "暫停",
    play: "播放",
    favorite: "收藏"
  }
};
const __vite_glob_0_61 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: common$1
}, Symbol.toStringTag, { value: "Module" }));
const comp = {
  more: "更多",
  homeListItem: {
    loading: "載入中..."
  },
  installApp: {
    description: "安裝應用程式，獲得更好的體驗",
    noPrompt: "不再提示",
    install: "立即安裝",
    cancel: "暫不安裝",
    download: "下載",
    downloadFailed: "下載失敗",
    downloadComplete: "下載完成",
    downloadProblem: "下載遇到問題？去",
    downloadProblemLinkText: "下載最新版本"
  },
  playlistDrawer: {
    title: "新增至播放清單",
    createPlaylist: "建立新播放清單",
    cancelCreate: "取消建立",
    create: "建立",
    playlistName: "播放清單名稱",
    privatePlaylist: "私人播放清單",
    publicPlaylist: "公開播放清單",
    createSuccess: "播放清單建立成功",
    createFailed: "播放清單建立失敗",
    addSuccess: "歌曲新增成功",
    addFailed: "歌曲新增失敗",
    private: "私人",
    public: "公開",
    count: "首歌曲",
    loginFirst: "請先登入",
    getPlaylistFailed: "取得播放清單失敗",
    inputPlaylistName: "請輸入播放清單名稱"
  },
  update: {
    title: "發現新版本",
    currentVersion: "目前版本",
    cancel: "暫不更新",
    checking: "檢查更新中...",
    prepareDownload: "準備下載...",
    downloading: "下載中...",
    readyToInstall: "更新包已下載完成，可以立即安裝",
    nowUpdate: "立即更新",
    downloadFailed: "下載失敗，請重試或手動下載",
    startFailed: "啟動下載失敗，請重試或手動下載",
    autoUpdateFailed: "自動更新失敗",
    openOfficialSite: "前往官網更新",
    manualFallbackHint: "自動更新失敗後，可前往官網下載安裝最新版本。",
    noDownloadUrl: "未找到適合目前系統的安裝包，請手動下載",
    installConfirmTitle: "安裝更新",
    installConfirmContent: "是否關閉應用程式並安裝更新？",
    manualInstallTip: "如果關閉應用程式後沒有正常彈出安裝程式，請至下載資料夾尋找檔案並手動開啟。",
    yesInstall: "立即安裝",
    noThanks: "稍後安裝",
    fileLocation: "檔案位置",
    copy: "複製路徑",
    copySuccess: "路徑已複製到剪貼簿",
    copyFailed: "複製失敗",
    backgroundDownload: "背景下載"
  },
  disclaimer: {
    title: "使用說明",
    warning: "本程式為開發測試版本，功能尚未完善，可能存在諸多問題及臭蟲，僅供學習交流使用。",
    item1: "本程式僅供個人學習、研究及技術交流之目的，不得用於任何商業用途。",
    item2: "請在下載後 24 小時內刪除，若對您有所幫助，請支持正版音樂。",
    item3: "使用本程式即代表您已了解並同意相關風險，開發者對任何損失概不負責。",
    agree: "我已了解並同意",
    disagree: "不同意並退出"
  },
  donate: {
    title: "支援開發者",
    subtitle: "您的支援是我持續更新的動力",
    tip: "捐贈完全採自願原則。即使不捐贈，您依然可以正常使用所有功能。感謝您的理解與支援！",
    wechat: "微信支付",
    alipay: "支付寶",
    wechatQR: "微信收款碼",
    alipayQR: "支付寶收款碼",
    scanTip: "請使用手機 App 掃描 QR Code 進行捐贈",
    enterApp: "進入程式",
    noForce: "捐贈並非強制，您可以點擊按鈕直接進入"
  },
  coffee: {
    title: "請我喝杯咖啡",
    alipay: "支付寶",
    wechat: "微信支付",
    alipayQR: "支付寶收款碼",
    wechatQR: "微信收款碼",
    coffeeDesc: "一杯咖啡，一份支持",
    coffeeDescLinkText: "查看更多",
    groupText: "微信公众号：AlgerMusic",
    messages: {
      copySuccess: "已複製到剪貼簿"
    },
    donateList: "請我喝杯咖啡"
  },
  playlistType: {
    title: "播放清單分類",
    showAll: "顯示全部",
    hide: "隱藏部分"
  },
  recommendAlbum: {
    title: "最新專輯"
  },
  recommendSinger: {
    title: "每日推薦",
    songlist: "每日推薦清單"
  },
  recommendSonglist: {
    title: "本週最熱音樂",
    empty: "暫無推薦歌單"
  },
  dailyRecommend: {
    title: "每日推薦",
    badge: "推薦",
    empty: "暫無推薦歌曲",
    intelligenceHint: "開啟心動模式，發現更多喜歡的音樂"
  },
  recommendMV: {
    title: "推薦MV"
  },
  newAlbum: {
    title: "專輯",
    empty: "暫無新專輯"
  },
  recommendNewMusic: {
    title: "新歌速遞"
  },
  privateContent: {
    title: "獨家放送"
  },
  djProgram: {
    title: "推薦電台"
  },
  homeHero: {
    dailyRecommend: "每日推薦",
    songs: "首",
    playNow: "立即播放",
    intelligenceMode: "心動模式",
    intelligenceModeOn: "心動中",
    intelligenceModeDesc: "開啟智慧推薦播放",
    intelligenceModeActiveDesc: "根據你的喜好智慧推薦",
    startIntelligence: "開啟心動",
    stopIntelligence: "關閉心動",
    playing: "播放中",
    toplistDesc: "熱門榜單",
    mvDesc: "音樂視訊",
    playlistDesc: "精選播放清單",
    personalFm: "私人FM",
    discoverMusic: "發現新音樂",
    personalFmDesc: "根據你的喜好推薦",
    recentPlays: "最近播放",
    viewAll: "查看全部",
    followedArtists: "關注歌手",
    newSongs: "首新歌",
    fromFollowedArtists: "來自你關注的歌手",
    recommendNewMusic: "推薦新音樂",
    newSongExpress: "新歌速遞",
    discoverNewReleases: "發現最新發行的好歌",
    hotPlaylists: "精選歌單",
    hotArtists: "熱門歌手",
    hotArtistsTitle: "熱門藝人",
    hotArtistsDesc: "當下最受歡迎的歌手",
    fmTrash: "不喜歡",
    fmNext: "下一首",
    quickNav: {
      myFavorite: "我的收藏",
      playHistory: "播放歷史",
      myProfile: "我的主頁",
      toplist: "排行榜"
    }
  },
  searchBar: {
    login: "登入",
    toLogin: "去登入",
    logout: "登出",
    set: "設定",
    theme: "主題",
    restart: "重新啟動",
    refresh: "重新整理",
    currentVersion: "目前版本",
    searchPlaceholder: "搜尋點什麼吧...",
    zoom: "頁面縮放",
    zoom100: "標準縮放100%",
    resetZoom: "點擊重設縮放",
    zoomDefault: "標準縮放",
    tabPlaylist: "播放清單",
    tabMv: "MV",
    tabCharts: "排行榜",
    cancelSearch: "取消",
    intelligenceMode: "心動模式",
    exitIntelligence: "退出心動模式"
  },
  titleBar: {
    closeTitle: "請選擇關閉方式",
    minimizeToTray: "最小化到系統匣",
    exitApp: "退出應用程式",
    rememberChoice: "記住我的選擇",
    closeApp: "關閉應用程式"
  },
  userPlayList: {
    title: "{name}的常聽"
  },
  musicList: {
    searchSongs: "搜尋歌曲",
    noSearchResults: "沒有找到相關歌曲",
    switchToNormal: "切換到預設版面",
    switchToCompact: "切換到緊湊版面",
    playAll: "播放全部",
    collect: "收藏",
    collectSuccess: "收藏成功",
    cancelCollectSuccess: "取消收藏成功",
    operationFailed: "操作失敗",
    cancelCollect: "取消收藏",
    addToPlaylist: "新增至播放清單",
    addToPlaylistSuccess: "新增至播放清單成功",
    songsAlreadyInPlaylist: "歌曲已存在於播放清單中",
    locateCurrent: "定位當前播放",
    historyRecommend: "歷史日推",
    fetchDatesFailed: "獲取日期列表失敗",
    fetchSongsFailed: "獲取歌曲列表失敗",
    noSongs: "暫無歌曲"
  },
  playlist: {
    import: {
      button: "播放清單匯入",
      title: "播放清單匯入",
      description: "支援透過元資料/文字/連結三種方式匯入播放清單",
      linkTab: "連結匯入",
      textTab: "文字匯入",
      localTab: "元資料匯入",
      linkPlaceholder: "請輸入播放清單連結，每行一個",
      textPlaceholder: "請輸入歌曲資訊，格式為：歌曲名 歌手名",
      localPlaceholder: "請輸入JSON格式的歌曲元資料",
      linkTips: "支援的連結來源：",
      linkTip1: "將播放清單分享到微信/微博/QQ後複製連結",
      linkTip2: "直接複製播放清單/個人主頁連結",
      linkTip3: "直接複製文章連結",
      textTips: "請輸入歌曲資訊，每行一首歌",
      textFormat: "格式：歌曲名 歌手名",
      localTips: "請新增歌曲元資料",
      localFormat: "格式範例：",
      songNamePlaceholder: "歌曲名稱",
      artistNamePlaceholder: "藝人名稱",
      albumNamePlaceholder: "專輯名稱",
      addSongButton: "新增歌曲",
      addLinkButton: "新增連結",
      options: "選項",
      importToStarPlaylist: "匯入到我喜歡的音樂",
      playlistNamePlaceholder: "請輸入播放清單名稱",
      importButton: "開始匯入",
      emptyLinkWarning: "請輸入播放清單連結",
      emptyTextWarning: "請輸入歌曲資訊",
      emptyLocalWarning: "請輸入歌曲元資料",
      invalidJsonFormat: "JSON格式不正確",
      importSuccess: "匯入任務建立成功",
      importFailed: "匯入失敗",
      importStatus: "匯入狀態",
      refresh: "重新整理",
      taskId: "任務ID",
      status: "狀態",
      successCount: "成功數量",
      failReason: "失敗原因",
      unknownError: "未知錯誤",
      statusPending: "等待處理",
      statusProcessing: "處理中",
      statusSuccess: "匯入成功",
      statusFailed: "匯入失敗",
      statusUnknown: "未知狀態",
      taskList: "任務清單",
      taskListTitle: "匯入任務清單",
      action: "操作",
      select: "選擇",
      fetchTaskListFailed: "取得任務清單失敗",
      noTasks: "暫無匯入任務",
      clearTasks: "清除任務",
      clearTasksConfirmTitle: "確認清除",
      clearTasksConfirmContent: "確定要清除所有匯入任務記錄嗎？此操作不可恢復。",
      confirm: "確認",
      cancel: "取消",
      clearTasksSuccess: "任務清單已清除",
      clearTasksFailed: "清除任務清單失敗"
    }
  },
  settings: "設定",
  user: "使用者",
  toplist: "排行榜",
  history: "收藏歷史",
  list: "播放清單",
  mv: "MV",
  home: "首頁",
  search: "搜尋",
  album: "專輯",
  localMusic: "本地音樂",
  pages: {
    toplist: {
      desc: "最具權威的音樂榜單，發現當下最熱門的音樂"
    },
    mv: {
      desc: "探索精彩影片內容",
      loadingMore: "載入更多中...",
      noMore: "— 已載入全部內容 —",
      area: {
        all: "全部",
        mainland: "內地",
        hktw: "港台",
        western: "歐美",
        japan: "日本",
        korea: "韓國"
      }
    },
    list: {
      desc: "發現更多好聽的播放清單",
      dailyRecommend: "每日推薦"
    },
    search: {
      desc: "探索當下最熱門的搜尋趨勢"
    },
    album: {
      area: {
        all: "全部",
        chinese: "華語",
        western: "歐美",
        korea: "韓國",
        japan: "日本"
      }
    }
  }
};
const __vite_glob_0_62 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: comp
}, Symbol.toStringTag, { value: "Module" }));
const donation = {
  description: "您的捐贈將用於支持開發和維護工作，包括但不限於伺服器維護、域名續費等。",
  message: "留言時可留下您的電子郵件或 github 名稱。",
  refresh: "重新整理列表",
  toDonateList: "請我喝杯咖啡",
  noMessage: "暫無留言",
  title: "捐贈列表"
};
const __vite_glob_0_63 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: donation
}, Symbol.toStringTag, { value: "Module" }));
const download = {
  title: "下載管理",
  localMusic: "本機音樂",
  count: "共 {count} 首歌曲",
  clearAll: "清空記錄",
  settings: "設定",
  tabs: {
    downloading: "下載中",
    downloaded: "已下載"
  },
  empty: {
    noTasks: "暫無下載任務",
    noDownloaded: "暫無已下載歌曲",
    noDownloadedHint: "去下載你喜歡的歌曲吧"
  },
  progress: {
    total: "總進度: {progress}%"
  },
  status: {
    downloading: "下載中",
    completed: "已完成",
    failed: "失敗",
    unknown: "未知"
  },
  artist: {
    unknown: "未知歌手"
  },
  delete: {
    title: "刪除確認",
    message: '確定要刪除歌曲 "{filename}" 嗎？此操作不可恢復。',
    confirm: "確定刪除",
    cancel: "取消",
    success: "刪除成功",
    failed: "刪除失敗",
    fileNotFound: "檔案不存在或已被移動，已從記錄中移除",
    recordRemoved: "檔案刪除失敗，但已從記錄中移除"
  },
  clear: {
    title: "清空下載記錄",
    message: "確定要清空所有下載記錄嗎？此操作不會刪除已下載的音樂檔案，但將清空所有記錄。",
    confirm: "確定清空",
    cancel: "取消",
    success: "下載記錄已清空",
    failed: "清空下載記錄失敗"
  },
  message: {
    downloadComplete: "{filename} 下載完成",
    downloadFailed: "{filename} 下載失敗: {error}"
  },
  loading: "載入中...",
  playStarted: "開始播放: {name}",
  playFailed: "播放失敗: {name}",
  path: {
    copy: "複製路徑",
    copied: "路徑已複製到剪貼簿",
    copyFailed: "複製路徑失敗"
  },
  settingsPanel: {
    title: "下載設定",
    path: "下載位置",
    pathDesc: "設定音樂檔案下載儲存的位置",
    pathPlaceholder: "請選擇下載路徑",
    noPathSelected: "請先選擇下載路徑",
    select: "選擇資料夾",
    open: "開啟資料夾",
    saveLyric: "單獨儲存歌詞檔案",
    saveLyricDesc: "下載歌曲時同時儲存一份 .lrc 歌詞檔案",
    fileFormat: "檔名格式",
    fileFormatDesc: "設定下載音樂時的檔案命名格式",
    customFormat: "自訂格式",
    separator: "分隔符號",
    separators: {
      dash: "空格-空格",
      underscore: "底線",
      space: "空格"
    },
    dragToArrange: "拖曳排序或使用箭頭按鈕調整順序：",
    formatVariables: "可用變數",
    preview: "預覽效果：",
    saveSuccess: "下載設定已儲存",
    presets: {
      songArtist: "歌曲名 - 歌手名",
      artistSong: "歌手名 - 歌曲名",
      songOnly: "僅歌曲名"
    },
    components: {
      songName: "歌曲名",
      artistName: "歌手名",
      albumName: "專輯名"
    }
  }
};
const __vite_glob_0_64 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: download
}, Symbol.toStringTag, { value: "Module" }));
const favorite = {
  title: "我的收藏",
  count: "共 {count} 首",
  batchDownload: "批次下載",
  download: "下載 ({count})",
  emptyTip: "還沒有收藏歌曲",
  downloadSuccess: "下載完成",
  downloadFailed: "下載失敗",
  downloading: "正在下載中，請稍候...",
  selectSongsFirst: "請先選擇要下載的歌曲",
  descending: "降",
  ascending: "升"
};
const __vite_glob_0_65 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: favorite
}, Symbol.toStringTag, { value: "Module" }));
const history = {
  title: "播放歷史",
  heatmapTitle: "熱力圖",
  playCount: "{count}",
  getHistoryFailed: "取得歷史記錄失敗",
  categoryTabs: {
    songs: "歌曲",
    playlists: "歌單",
    albums: "專輯",
    podcasts: "播客"
  },
  podcastTabs: {
    episodes: "節目",
    radios: "電台"
  },
  tabs: {
    all: "全部記錄",
    local: "本地記錄",
    cloud: "雲端記錄"
  },
  getCloudRecordFailed: "取得雲端記錄失敗",
  needLogin: "請使用cookie登入以查看雲端記錄",
  merging: "正在合併記錄...",
  noDescription: "暫無描述",
  noData: "暫無記錄",
  heatmap: {
    title: "播放熱力圖",
    loading: "正在載入數據...",
    unit: "次播放",
    footerText: "滑鼠懸停查看詳細信息",
    playCount: "播放 {count} 次",
    topSongs: "當天熱門歌曲",
    times: "次",
    totalPlays: "總播放次數",
    activeDays: "活躍天數",
    noData: "暫無播放記錄",
    colorTheme: "配色方案",
    colors: {
      green: "綠色",
      blue: "藍色",
      orange: "橙色",
      purple: "紫色",
      red: "紅色"
    },
    mostPlayedSong: "播放最多的歌曲",
    mostActiveDay: "最活躍的一天",
    latestNightSong: "最晚播放的歌曲"
  }
};
const __vite_glob_0_66 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: history
}, Symbol.toStringTag, { value: "Module" }));
const localMusic = {
  title: "本地音樂",
  scanFolder: "掃描資料夾",
  removeFolder: "移除資料夾",
  scanning: "正在掃描...",
  scanComplete: "掃描完成",
  playAll: "播放全部",
  search: "搜尋本地音樂",
  emptyState: "暫無本地音樂，請先選擇資料夾進行掃描",
  fileNotFound: "檔案不存在或已被移動",
  rescan: "重新掃描",
  songCount: "{count} 首歌曲"
};
const __vite_glob_0_67 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: localMusic
}, Symbol.toStringTag, { value: "Module" }));
const login = {
  title: {
    qr: "掃碼登入",
    phone: "手機號登入",
    cookie: "Cookie登入",
    uid: "UID登入"
  },
  qrTip: "使用網易雲APP掃碼登入",
  phoneTip: "使用網易雲帳號登入",
  tokenTip: "輸入有效的網易雲音樂Cookie即可登入",
  uidTip: "輸入使用者ID快速登入",
  placeholder: {
    phone: "手機號",
    password: "密碼",
    cookie: "請輸入網易雲音樂Cookie（token）",
    uid: "請輸入使用者ID（UID）"
  },
  button: {
    login: "登入",
    switchToQr: "掃碼登入",
    switchToPhone: "手機號登入",
    switchToToken: "使用Cookie登入",
    switchToUid: "UID登入",
    backToQr: "返回二維碼登入",
    cookieLogin: "Cookie登入",
    autoGetCookie: "自動取得Cookie",
    refresh: "點擊刷新",
    refreshing: "刷新中...",
    refreshQr: "刷新二維碼"
  },
  message: {
    loginSuccess: "登入成功",
    tokenLoginSuccess: "Cookie登入成功",
    uidLoginSuccess: "UID登入成功",
    loadError: "載入登入資訊時出錯",
    qrCheckError: "檢查二維碼狀態時出錯",
    tokenRequired: "請輸入Cookie",
    tokenInvalid: "Cookie無效，請檢查後重試",
    uidRequired: "請輸入使用者ID",
    uidInvalid: "使用者ID無效或使用者不存在",
    uidLoginFailed: "UID登入失敗，請檢查使用者ID是否正確",
    autoGetCookieSuccess: "自動取得Cookie成功",
    autoGetCookieFailed: "自動取得Cookie失敗",
    autoGetCookieTip: "將開啟網易雲音樂登入頁面，請完成登入後關閉視窗",
    loginFailed: "登入失敗",
    phoneRequired: "請輸入手機號",
    passwordRequired: "請輸入密碼",
    phoneLoginFailed: "手機號登入失敗，請檢查手機號和密碼是否正確",
    qrCheckFailed: "檢查二維碼狀態失敗，請刷新重試",
    qrLoading: "正在載入二維碼...",
    qrExpired: "二維碼已過期，請點擊刷新",
    qrExpiredShort: "二維碼已過期",
    qrExpiredWarning: "二維碼已過期，請點擊刷新獲取新的二維碼",
    qrScanned: "已掃碼，請在手機上確認登入",
    qrScannedShort: "已掃碼",
    qrScannedInfo: "已扫码，请在手机上确认登录",
    qrConfirmed: "登入成功，正在跳轉...",
    qrGenerating: "正在生成二維碼..."
  },
  qrTitle: "掃碼登入網易雲音樂",
  uidWarning: "注意：UID登入僅用於查看使用者公開資訊，無法訪問需要登入權限的功能"
};
const __vite_glob_0_68 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: login
}, Symbol.toStringTag, { value: "Module" }));
const player = {
  nowPlaying: "正在播放",
  playlist: "播放清單",
  lyrics: "歌詞",
  previous: "上一個",
  play: "播放",
  pause: "暫停",
  next: "下一個",
  volumeUp: "音量增加",
  volumeDown: "音量減少",
  mute: "靜音",
  unmute: "取消靜音",
  songNum: "歌曲總數：{num}",
  addCorrection: "提前 {num} 秒",
  subtractCorrection: "延遲 {num} 秒",
  playFailed: "目前歌曲播放失敗，播放下一首",
  parseFailedPlayNext: "歌曲解析失敗，播放下一首",
  consecutiveFailsError: "播放遇到錯誤，可能是網路波動或解析源失效，請切換播放清單或稍後重試",
  playMode: {
    sequence: "順序播放",
    loop: "單曲循環",
    random: "隨機播放"
  },
  fullscreen: {
    enter: "全螢幕",
    exit: "退出全螢幕"
  },
  close: "關閉",
  modeHint: {
    single: "單曲循環",
    list: "自動播放下一個"
  },
  lrc: {
    noLrc: "暫無歌詞, 請欣賞",
    noAutoScroll: "本歌詞不支持自動滾動"
  },
  reparse: {
    title: "選擇解析音源",
    desc: "點擊音源直接進行解析，下次播放此歌曲時將使用所選音源",
    success: "重新解析成功",
    failed: "重新解析失敗",
    warning: "請選擇一個音源",
    bilibiliNotSupported: "B站影片不支援重新解析",
    processing: "解析中...",
    clear: "清除自訂音源",
    customApiFailed: "自定義API解析失敗，正在嘗試使用內置音源...",
    customApiError: "自定義API請求出錯，正在嘗試使用內置音源..."
  },
  playBar: {
    expand: "展開歌詞",
    collapse: "收合歌詞",
    like: "喜歡",
    lyric: "歌詞",
    noSongPlaying: "沒有正在播放的歌曲",
    eq: "等化器",
    playList: "播放清單",
    reparse: "重新解析",
    playMode: {
      sequence: "順序播放",
      loop: "循環播放",
      random: "隨機播放"
    },
    play: "開始播放",
    pause: "暫停播放",
    prev: "上一首",
    next: "下一首",
    volume: "音量",
    favorite: "已收藏{name}",
    unFavorite: "已取消收藏{name}",
    miniPlayBar: "迷你播放列",
    playbackSpeed: "播放速度",
    advancedControls: "更多設定",
    intelligenceMode: {
      title: "心動模式",
      needCookieLogin: "請使用 Cookie 方式登入後使用心動模式",
      noFavoritePlaylist: "未找到我喜歡的音樂歌單",
      noLikedSongs: "您還沒有喜歡的歌曲",
      loading: "正在載入心動模式",
      success: "已載入 {count} 首歌曲",
      failed: "取得心動模式清單失敗",
      error: "心動模式播放出錯"
    }
  },
  eq: {
    title: "等化器",
    reset: "重設",
    on: "開啟",
    off: "關閉",
    bass: "低音",
    midrange: "中音",
    treble: "高音",
    presets: {
      flat: "平坦",
      pop: "流行",
      rock: "搖滾",
      classical: "古典",
      jazz: "爵士",
      electronic: "電子",
      hiphop: "嘻哈",
      rb: "R&B",
      metal: "金屬",
      vocal: "人聲",
      dance: "舞曲",
      acoustic: "原聲",
      custom: "自訂"
    }
  },
  // 播放器設定
  settings: {
    title: "播放設定",
    playbackSpeed: "播放速度"
  },
  // 定時關閉功能相關
  sleepTimer: {
    title: "定時關閉",
    cancel: "取消定時",
    timeMode: "按時間關閉",
    songsMode: "按歌曲數關閉",
    playlistEnd: "播放完清單後關閉",
    afterPlaylist: "播放完清單後關閉",
    activeUntilEnd: "播放至清單結束",
    minutes: "分鐘",
    hours: "小時",
    songs: "首歌",
    set: "設定",
    timerSetSuccess: "已設定{minutes}分鐘後關閉",
    songsSetSuccess: "已設定播放{songs}首歌後關閉",
    playlistEndSetSuccess: "已設定播放完清單後關閉",
    timerCancelled: "已取消定時關閉",
    timerEnded: "定時關閉已觸發",
    playbackStopped: "音樂播放已停止",
    minutesRemaining: "剩餘{minutes}分鐘",
    songsRemaining: "剩餘{count}首歌"
  },
  playList: {
    clearAll: "清空播放清單",
    alreadyEmpty: "播放清單已經為空",
    cleared: "已清空播放清單",
    empty: "播放清單為空",
    clearConfirmTitle: "清空播放清單",
    clearConfirmContent: "這將清空所有播放清單中的歌曲並停止目前播放。是否繼續？"
  }
};
const __vite_glob_0_69 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: player
}, Symbol.toStringTag, { value: "Module" }));
const podcast = {
  podcast: "播客",
  mySubscriptions: "我的訂閱",
  discover: "發現",
  categories: "分類",
  todayPerfered: "今日優選",
  recommended: "推薦電台",
  hotRanking: "熱門榜",
  newRanking: "新晉榜",
  subscribeCount: "訂閱",
  programCount: "期節目",
  subscribe: "訂閱",
  subscribed: "已訂閱",
  unsubscribe: "取消訂閱",
  unsubscribed: "已取消訂閱",
  subscribeSuccess: "訂閱成功",
  unsubscribeFailed: "取消訂閱失敗",
  subscribeFailed: "訂閱失敗",
  radioDetail: "電台詳情",
  programList: "節目列表",
  playProgram: "播放節目",
  recentPlayed: "最近播放",
  listeners: "收聽",
  noSubscriptions: "暫無訂閱",
  goDiscover: "去發現播客",
  searchPodcast: "搜尋播客",
  category: "分類",
  all: "全部",
  dj: "主播",
  episodes: "期",
  playAll: "播放全部",
  popularCategories: "熱門分類",
  allCategories: "全部分類",
  categoryRadios: "分類電台",
  exploreCategoryRadios: "探索更多精彩電台",
  hotRadios: "熱門電台",
  noCategoryRadios: "該分類暫無電台",
  searchPlaceholder: "搜尋播客、電台節目...",
  searchResults: "搜尋結果"
};
const __vite_glob_0_70 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: podcast
}, Symbol.toStringTag, { value: "Module" }));
const search = {
  title: {
    hotSearch: "熱搜列表",
    searchList: "搜尋列表",
    searchHistory: "搜尋歷史"
  },
  button: {
    clear: "清空",
    back: "返回",
    playAll: "播放列表"
  },
  loading: {
    more: "載入中...",
    failed: "搜尋失敗",
    searching: "搜尋中..."
  },
  noMore: "沒有更多了",
  error: {
    searchFailed: "搜尋失敗"
  },
  search: {
    single: "單曲",
    album: "專輯",
    playlist: "歌單",
    mv: "MV",
    djradio: "電台",
    bilibili: "B站"
  },
  history: "搜尋歷史",
  hot: "熱門搜尋",
  suggestions: "搜尋建議"
};
const __vite_glob_0_71 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: search
}, Symbol.toStringTag, { value: "Module" }));
const settings = {
  theme: "主題",
  language: "語言",
  regard: "關於",
  logout: "登出",
  sections: {
    basic: "基礎設定",
    playback: "播放設定",
    application: "應用程式設定",
    network: "網路設定",
    system: "系統管理",
    donation: "捐贈支持",
    about: "關於"
  },
  basic: {
    themeMode: "主題模式",
    themeModeDesc: "切換日間/夜間主題",
    autoTheme: "跟隨系統",
    manualTheme: "手動切換",
    language: "語言設定",
    languageDesc: "切換顯示語言",
    tokenManagement: "Cookie管理",
    tokenManagementDesc: "管理網易雲音樂登入Cookie",
    tokenStatus: "目前Cookie狀態",
    tokenSet: "已設定",
    tokenNotSet: "未設定",
    setToken: "設定Cookie",
    modifyToken: "修改Cookie",
    clearToken: "清除Cookie",
    font: "字體設定",
    fontDesc: "選擇字體，優先使用排在前面的字體",
    fontScope: {
      global: "全域",
      lyric: "僅歌詞"
    },
    animation: "動畫速度",
    animationDesc: "是否開起動畫",
    animationSpeed: {
      slow: "極慢",
      normal: "正常",
      fast: "極快"
    },
    fontPreview: {
      title: "字體預覽",
      chinese: "中文",
      english: "English",
      japanese: "日本語",
      korean: "한국어",
      chineseText: "靜夜思 床前明月光 疑是地上霜",
      englishText: "The quick brown fox jumps over the lazy dog",
      japaneseText: "あいうえお かきくけこ さしすせそ",
      koreanText: "가나다라마 바사아자차 카타파하"
    },
    gpuAcceleration: "GPU加速",
    gpuAccelerationDesc: "啟用或禁用硬體加速，可以提高渲染性能，但可能會增加GPU負載",
    gpuAccelerationRestart: "更改GPU加速設定需要重啟應用後生效",
    gpuAccelerationChangeSuccess: "GPU加速設定已更新，重啟應用後生效",
    gpuAccelerationChangeError: "GPU加速設定更新失敗",
    tabletMode: "平板模式",
    tabletModeDesc: "啟用後將在移動設備上使用PC樣式界面，適合平板等大屏設備"
  },
  playback: {
    quality: "音質設定",
    qualityDesc: "選擇音樂播放音質（網易云VIP）",
    qualityOptions: {
      standard: "標準",
      higher: "較高",
      exhigh: "極高",
      lossless: "無損",
      hires: "Hi-Res",
      jyeffect: "高清環繞聲",
      sky: "沉浸環繞聲",
      dolby: "杜比全景聲",
      jymaster: "超清母帶"
    },
    musicSources: "音源設定",
    musicSourcesDesc: "選擇音樂解析使用的音源平台",
    musicSourcesWarning: "至少需要選擇一個音源平台",
    musicUnblockEnable: "啟用音樂解析",
    musicUnblockEnableDesc: "開啟後將嘗試解析無法播放的音樂",
    configureMusicSources: "設定音源",
    selectedMusicSources: "已選音源：",
    noMusicSources: "未選擇音源",
    gdmusicInfo: "GD音樂台可自動解析多個平台音源，自動選擇最佳結果",
    autoPlay: "自動播放",
    autoPlayDesc: "重新開啟應用程式時是否自動繼續播放",
    audioDevice: "音訊輸出裝置",
    audioDeviceDesc: "選擇音訊輸出裝置，如揚聲器、耳機或藍牙裝置",
    testAudio: "測試",
    selectAudioDevice: "選擇輸出裝置",
    showStatusBar: "是否顯示狀態列控制功能",
    showStatusBarContent: "可以在您的mac狀態列顯示音樂控制功能(重啟後生效)",
    fallbackParser: "備用解析服務 (GD音樂台)",
    fallbackParserDesc: "當勾選「GD音樂台」且常規音源無法播放時，將使用此服務嘗試解析。",
    parserGD: "GD 音樂台 (內建)",
    parserCustom: "自訂 API",
    // 音源標籤
    sourceLabels: {
      migu: "migu",
      kugou: "kugou",
      kuwo: "kuwo",
      pyncmd: "pyncmd",
      qq: "qq",
      joox: "JOOX",
      bilibili: "Bilibili",
      gdmusic: "gdmusic",
      lxMusic: "lxMusic",
      custom: "自訂 API"
    },
    customApi: {
      sectionTitle: "自訂 API 設定",
      importConfig: "匯入 JSON 設定",
      currentSource: "目前音源",
      notImported: "尚未匯入自訂音源。",
      importSuccess: "成功匯入音源：{name}",
      importFailed: "匯入失敗：{message}",
      enableHint: "請先匯入 JSON 設定檔才能啟用",
      status: {
        imported: "已匯入自訂音源",
        notImported: "未匯入"
      }
    },
    lxMusic: {
      tabs: {
        sources: "音源選擇",
        lxMusic: "落雪音源",
        customApi: "自訂API"
      },
      scripts: {
        title: "已匯入的音源腳本",
        importLocal: "本機匯入",
        importOnline: "線上匯入",
        urlPlaceholder: "輸入落雪音源腳本 URL",
        importBtn: "匯入",
        empty: "暫無已匯入的落雪音源",
        notConfigured: "未設定 (請至落雪音源分頁設定)",
        importHint: "匯入相容的自訂 API 外掛以擴充音源",
        noScriptWarning: "請先匯入落雪音源腳本",
        noSelectionWarning: "請先選擇一個落雪音源",
        notFound: "音源不存在",
        switched: "已切換到音源: {name}",
        deleted: "已刪除音源: {name}",
        enterUrl: "請輸入腳本 URL",
        invalidUrl: "無效的 URL 格式",
        invalidScript: "無效的落雪音源腳本，未找到 globalThis.lx 相關程式碼",
        nameRequired: "名稱不能為空",
        renameSuccess: "重新命名成功"
      }
    }
  },
  application: {
    closeAction: "關閉行為",
    closeActionDesc: "選擇關閉視窗時的行為",
    closeOptions: {
      ask: "每次詢問",
      minimize: "最小化到系統匣",
      close: "直接退出"
    },
    shortcut: "快捷鍵設定",
    shortcutDesc: "自訂全域快捷鍵",
    download: "下載管理",
    downloadDesc: "是否始終顯示下載清單按鈕",
    unlimitedDownload: "無限制下載",
    unlimitedDownloadDesc: "開啟後將無限制下載音樂（可能出現下載失敗的情況）, 預設限制 300 首",
    downloadPath: "下載目錄",
    downloadPathDesc: "選擇音樂檔案的下載位置",
    remoteControl: "遠端控制",
    remoteControlDesc: "設定遠端控制功能"
  },
  network: {
    apiPort: "音樂API連接埠",
    apiPortDesc: "修改後需要重啟應用程式",
    proxy: "代理設定",
    proxyDesc: "無法存取音樂時可以開啟代理",
    proxyHost: "代理位址",
    proxyHostPlaceholder: "請輸入代理位址",
    proxyPort: "代理連接埠",
    proxyPortPlaceholder: "請輸入代理連接埠",
    realIP: "realIP設定",
    realIPDesc: "由於限制,此項目在國外使用會受到限制可使用realIP參數,傳進國內IP解決",
    messages: {
      proxySuccess: "代理設定已儲存，重啟應用程式後生效",
      proxyError: "請檢查輸入是否正確",
      realIPSuccess: "真實IP設定已儲存",
      realIPError: "請輸入有效的IP位址"
    }
  },
  system: {
    cache: "快取管理",
    cacheDesc: "清除快取",
    diskCache: "磁碟快取",
    diskCacheDesc: "將播放過的音樂與歌詞快取到本機磁碟，加速二次播放",
    cacheDirectory: "快取目錄",
    cacheDirectoryDesc: "自訂音樂與歌詞快取儲存位置",
    selectDirectory: "選擇目錄",
    openDirectory: "開啟目錄",
    cacheMaxSize: "快取上限",
    cacheMaxSizeDesc: "達到上限時會自動清理較舊快取",
    cleanupPolicy: "清理策略",
    cleanupPolicyDesc: "快取達到上限時的自動清理規則",
    cleanupPolicyOptions: {
      lru: "最近最少使用",
      fifo: "先進先出"
    },
    cacheStatus: "快取狀態",
    cacheStatusDesc: "已用 {used} / 上限 {limit}",
    cacheStatusDetail: "音樂 {musicCount} 首，歌詞 {lyricCount} 首",
    manageDiskCache: "手動清理磁碟快取",
    manageDiskCacheDesc: "依快取類型進行清理",
    clearMusicCache: "清理音樂快取",
    clearLyricCache: "清理歌詞快取",
    clearAllCache: "清理全部快取",
    switchDirectoryMigrateTitle: "偵測到既有快取",
    switchDirectoryMigrateContent: "是否將舊目錄快取搬移到新目錄？",
    switchDirectoryMigrateConfirm: "搬移",
    switchDirectoryDestroyTitle: "是否刪除舊快取",
    switchDirectoryDestroyContent: "不搬移時，是否刪除舊目錄的快取檔案？",
    switchDirectoryDestroyConfirm: "刪除",
    switchDirectoryKeepOld: "保留舊快取",
    cacheClearTitle: "請選擇要清除的快取類型：",
    cacheTypes: {
      history: {
        label: "播放歷史",
        description: "清除播放過的歌曲記錄"
      },
      favorite: {
        label: "收藏記錄",
        description: "清除本機收藏的歌曲記錄(不會影響雲端收藏)"
      },
      user: {
        label: "使用者資料",
        description: "清除登入資訊和使用者相關資料"
      },
      settings: {
        label: "應用程式設定",
        description: "清除應用程式的所有自訂設定"
      },
      downloads: {
        label: "下載記錄",
        description: "清除下載歷史記錄(不會刪除已下載的檔案)"
      },
      resources: {
        label: "音樂資源",
        description: "清除已載入的音樂檔案、歌詞等資源快取"
      },
      lyrics: {
        label: "歌詞資源",
        description: "清除已載入的歌詞資源快取"
      }
    },
    restart: "重新啟動",
    restartDesc: "重新啟動應用程式",
    messages: {
      clearSuccess: "清除成功，部分設定在重啟後生效",
      diskCacheClearSuccess: "磁碟快取已清理",
      diskCacheClearFailed: "清理磁碟快取失敗",
      diskCacheStatsLoadFailed: "讀取快取狀態失敗",
      switchDirectorySuccess: "快取目錄已切換，舊快取已保留",
      switchDirectoryFailed: "快取目錄切換失敗",
      switchDirectoryMigrated: "快取目錄已切換，已搬移 {count} 個快取檔案",
      switchDirectoryDestroyed: "快取目錄已切換，已刪除 {count} 個舊快取檔案"
    }
  },
  about: {
    version: "版本",
    checkUpdate: "檢查更新",
    checking: "檢查中...",
    latest: "目前已是最新版本",
    hasUpdate: "發現新版本",
    gotoUpdate: "前往更新",
    manualUpdate: "官網更新",
    gotoGithub: "前往 Github",
    author: "作者",
    authorDesc: "algerkong 點個star🌟呗",
    messages: {
      checkError: "檢查更新失敗，請稍後重試"
    }
  },
  validation: {
    selectProxyProtocol: "請選擇代理協議",
    proxyHost: "請輸入代理位址",
    portNumber: "請輸入有效的連接埠號(1-65535)"
  },
  lyricSettings: {
    title: "歌詞設定",
    tabs: {
      display: "顯示",
      interface: "介面",
      typography: "文字",
      background: "背景",
      mobile: "行動端"
    },
    pureMode: "純淨模式",
    hideCover: "隱藏封面",
    centerDisplay: "置中顯示",
    showTranslation: "顯示翻譯",
    hideLyrics: "隱藏歌詞",
    hidePlayBar: "隱藏播放列",
    hideMiniPlayBar: "隱藏迷你播放列",
    showMiniPlayBar: "顯示迷你播放列",
    backgroundTheme: "背景主題",
    themeOptions: {
      default: "預設",
      light: "亮色",
      dark: "暗色"
    },
    fontSize: "字體大小",
    fontSizeMarks: {
      small: "小",
      medium: "中",
      large: "大"
    },
    fontWeight: "字體粗細",
    fontWeightMarks: {
      thin: "細",
      normal: "常規",
      bold: "粗"
    },
    letterSpacing: "字間距",
    letterSpacingMarks: {
      compact: "緊湊",
      default: "預設",
      loose: "寬鬆"
    },
    lineHeight: "行高",
    lineHeightMarks: {
      compact: "緊湊",
      default: "預設",
      loose: "寬鬆"
    },
    contentWidth: "內容區寬度",
    mobileLayout: "行動端佈局",
    layoutOptions: {
      default: "預設",
      ios: "iOS 風格",
      android: "Android 風格"
    },
    mobileCoverStyle: "封面風格",
    coverOptions: {
      record: "唱片",
      square: "方形",
      full: "全螢幕"
    },
    lyricLines: "歌詞行數",
    mobileUnavailable: "此設定僅在行動端可用",
    // 背景設定
    background: {
      useCustomBackground: "使用自訂背景",
      backgroundMode: "背景模式",
      modeOptions: {
        solid: "純色",
        gradient: "漸層",
        image: "圖片",
        css: "CSS"
      },
      solidColor: "選擇顏色",
      presetColors: "預設顏色",
      customColor: "自訂顏色",
      gradientEditor: "漸層編輯器",
      gradientColors: "漸層顏色",
      gradientDirection: "漸層方向",
      directionOptions: {
        toBottom: "上到下",
        toRight: "左到右",
        toBottomRight: "左上到右下",
        angle45: "45度",
        toTop: "下到上",
        toLeft: "右到左"
      },
      addColor: "新增顏色",
      removeColor: "移除顏色",
      imageUpload: "上傳圖片",
      imagePreview: "圖片預覽",
      clearImage: "清除圖片",
      imageBlur: "模糊度",
      imageBrightness: "明暗度",
      customCss: "自訂 CSS 樣式",
      customCssPlaceholder: "輸入 CSS 樣式，如: background: linear-gradient(...)",
      customCssHelp: "支援任意 CSS background 屬性",
      reset: "重設為預設",
      fileSizeLimit: "圖片大小限制: 20MB",
      invalidImageFormat: "無效的圖片格式",
      imageTooLarge: "圖片過大，請選擇小於 20MB 的圖片"
    }
  },
  themeColor: {
    title: "歌詞主題色",
    presetColors: "預設顏色",
    customColor: "自訂顏色",
    preview: "預覽效果",
    previewText: "歌詞效果",
    colorNames: {
      "spotify-green": "Spotify 綠",
      "apple-blue": "蘋果藍",
      "youtube-red": "YouTube 紅",
      orange: "活力橙",
      purple: "神秘紫",
      pink: "櫻花粉"
    },
    tooltips: {
      openColorPicker: "開啟色板",
      closeColorPicker: "關閉色板"
    },
    placeholder: "#1db954"
  },
  translationEngine: "歌詞翻譯引擎",
  translationEngineOptions: {
    none: "關閉",
    opencc: "OpenCC 繁化"
  },
  shortcutSettings: {
    title: "快捷鍵設定",
    shortcut: "快捷鍵",
    shortcutDesc: "自訂快捷鍵",
    summaryReady: "目前快捷鍵設定可直接儲存",
    summaryRecording: "正在錄製新的快捷鍵組合",
    summaryBlocked: "存在衝突或無效項目，請先修正",
    platformHintMac: "macOS 下 CommandOrControl 會顯示為 Cmd",
    platformHintWindows: "Windows 下 CommandOrControl 會顯示為 Ctrl",
    platformHintLinux: "Linux 下 CommandOrControl 會顯示為 Ctrl",
    platformHintGeneric: "CommandOrControl 會依系統自動適配",
    enabledCount: "已啟用",
    recordingTip: "點擊快捷鍵欄位後輸入組合鍵，Esc 取消，Delete 可停用",
    shortcutConflict: "快捷鍵衝突",
    inputPlaceholder: "點擊輸入快捷鍵",
    clickToRecord: "點擊後輸入快捷鍵",
    recording: "錄製中...",
    resetShortcuts: "恢復預設",
    restoreSingle: "恢復",
    disableAll: "全部停用",
    enableAll: "全部啟用",
    groups: {
      playback: "播放控制",
      sound: "音量與收藏",
      window: "視窗控制"
    },
    togglePlay: "播放/暫停",
    togglePlayDesc: "切換目前歌曲播放狀態",
    prevPlay: "上一首",
    prevPlayDesc: "切換到上一首歌曲",
    nextPlay: "下一首",
    nextPlayDesc: "切換到下一首歌曲",
    volumeUp: "增加音量",
    volumeUpDesc: "提高播放器音量",
    volumeDown: "減少音量",
    volumeDownDesc: "降低播放器音量",
    toggleFavorite: "收藏/取消收藏",
    toggleFavoriteDesc: "收藏或取消目前歌曲",
    toggleWindow: "顯示/隱藏視窗",
    toggleWindowDesc: "快速顯示或隱藏主視窗",
    scopeGlobal: "全域",
    scopeApp: "應用程式內",
    enabled: "已啟用",
    disabled: "已停用",
    issueInvalid: "組合無效",
    issueReserved: "系統保留",
    registrationWarningTitle: "以下快捷鍵未能註冊，請改用其他組合",
    registrationOccupied: "被系統或其他應用程式占用",
    registrationInvalid: "鍵位格式無效",
    messages: {
      resetSuccess: "已恢復預設快捷鍵，請記得儲存",
      conflict: "存在快捷鍵衝突，請重新設定",
      saveSuccess: "快捷鍵設定已儲存",
      saveError: "快捷鍵儲存失敗，請重試",
      saveValidationError: "快捷鍵校驗未通過，請檢查後重試",
      partialRegistered: "已儲存，但部分全域快捷鍵未註冊成功",
      cancelEdit: "已取消修改",
      clearToDisable: "已停用該快捷鍵",
      invalidShortcut: "快捷鍵無效，請輸入有效組合",
      disableAll: "已停用所有快捷鍵，請記得儲存",
      enableAll: "已啟用所有快捷鍵，請記得儲存"
    }
  },
  remoteControl: {
    title: "遠端控制",
    enable: "啟用遠端控制",
    port: "服務連接埠",
    allowedIps: "允許的 IP 位址",
    addIp: "新增 IP",
    emptyListHint: "空白清單表示允許所有 IP 存取",
    saveSuccess: "遠端控制設定已儲存",
    accessInfo: "遠端控制存取位址："
  },
  cookie: {
    title: "Cookie設定",
    description: "請輸入網易雲音樂的Cookie：",
    placeholder: "請貼上完整的Cookie...",
    help: {
      format: 'Cookie通常以 "MUSIC_U=" 開頭',
      source: "可以從瀏覽器開發者工具的網路請求中取得",
      storage: "Cookie設定後將自動儲存到本機儲存"
    },
    action: {
      save: "儲存Cookie",
      paste: "貼上",
      clear: "清空"
    },
    validation: {
      required: "請輸入Cookie",
      format: "Cookie格式可能不正確，請檢查是否包含MUSIC_U"
    },
    message: {
      saveSuccess: "Cookie儲存成功",
      saveError: "Cookie儲存失敗",
      pasteSuccess: "貼上成功",
      pasteError: "貼上失敗，請手動複製"
    },
    info: {
      length: "目前長度：{length} 字元"
    }
  }
};
const __vite_glob_0_72 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: settings
}, Symbol.toStringTag, { value: "Module" }));
const songItem = {
  menu: {
    play: "播放",
    playNext: "下一首播放",
    download: "下載歌曲",
    downloadLyric: "下載歌詞",
    addToPlaylist: "新增至播放清單",
    favorite: "喜歡",
    unfavorite: "取消喜歡",
    removeFromPlaylist: "從播放清單中刪除",
    dislike: "不喜歡",
    undislike: "取消不喜歡"
  },
  message: {
    downloading: "正在下載中，請稍候...",
    downloadFailed: "下載失敗",
    downloadQueued: "已加入下載佇列",
    addedToNextPlay: "已新增至下一首播放",
    getUrlFailed: "取得音樂下載位址失敗，請檢查是否登入",
    noLyric: "該歌曲暫無歌詞",
    lyricDownloaded: "歌詞下載成功",
    lyricDownloadFailed: "歌詞下載失敗"
  },
  dialog: {
    dislike: {
      title: "提示！",
      content: "確認不喜歡這首歌嗎？再次進入將從每日推薦中排除。",
      positiveText: "不喜歡",
      negativeText: "取消"
    }
  }
};
const __vite_glob_0_73 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: songItem
}, Symbol.toStringTag, { value: "Module" }));
const user = {
  profile: {
    followers: "粉絲",
    following: "關注",
    level: "等級"
  },
  playlist: {
    created: "建立的歌單",
    mine: "我建立的",
    trackCount: "{count}首",
    playCount: "播放{count}次"
  },
  tabs: {
    created: "建立",
    favorite: "收藏",
    album: "專輯"
  },
  ranking: {
    title: "聽歌排行",
    playCount: "{count}次"
  },
  follow: {
    title: "關注列表",
    viewPlaylist: "查看歌單",
    noFollowings: "暫無關注",
    loadMore: "載入更多",
    noSignature: "這個傢伙很懶，什麼都沒留下",
    userFollowsTitle: "的關注",
    myFollowsTitle: "我的關注"
  },
  follower: {
    title: "粉絲列表",
    noFollowers: "暫無粉絲",
    loadMore: "載入更多",
    userFollowersTitle: "的粉絲",
    myFollowersTitle: "我的粉絲"
  },
  detail: {
    playlists: "歌單",
    records: "聽歌排行",
    noPlaylists: "暫無歌單",
    noRecords: "暫無聽歌記錄",
    artist: "歌手",
    noSignature: "這個人很懶，什麼都沒留下",
    invalidUserId: "使用者ID無效",
    noRecordPermission: "{name}不讓你聽歌排行"
  },
  message: {
    loadFailed: "載入使用者頁面失敗",
    deleteSuccess: "刪除成功",
    deleteFailed: "刪除失敗"
  }
};
const __vite_glob_0_74 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: user
}, Symbol.toStringTag, { value: "Module" }));
const allLangModules = /* @__PURE__ */ Object.assign({ "./lang/en-US/artist.ts": __vite_glob_0_0, "./lang/en-US/common.ts": __vite_glob_0_1, "./lang/en-US/comp.ts": __vite_glob_0_2, "./lang/en-US/donation.ts": __vite_glob_0_3, "./lang/en-US/download.ts": __vite_glob_0_4, "./lang/en-US/favorite.ts": __vite_glob_0_5, "./lang/en-US/history.ts": __vite_glob_0_6, "./lang/en-US/localMusic.ts": __vite_glob_0_7, "./lang/en-US/login.ts": __vite_glob_0_8, "./lang/en-US/player.ts": __vite_glob_0_9, "./lang/en-US/podcast.ts": __vite_glob_0_10, "./lang/en-US/search.ts": __vite_glob_0_11, "./lang/en-US/settings.ts": __vite_glob_0_12, "./lang/en-US/songItem.ts": __vite_glob_0_13, "./lang/en-US/user.ts": __vite_glob_0_14, "./lang/ja-JP/artist.ts": __vite_glob_0_15, "./lang/ja-JP/common.ts": __vite_glob_0_16, "./lang/ja-JP/comp.ts": __vite_glob_0_17, "./lang/ja-JP/donation.ts": __vite_glob_0_18, "./lang/ja-JP/download.ts": __vite_glob_0_19, "./lang/ja-JP/favorite.ts": __vite_glob_0_20, "./lang/ja-JP/history.ts": __vite_glob_0_21, "./lang/ja-JP/localMusic.ts": __vite_glob_0_22, "./lang/ja-JP/login.ts": __vite_glob_0_23, "./lang/ja-JP/player.ts": __vite_glob_0_24, "./lang/ja-JP/podcast.ts": __vite_glob_0_25, "./lang/ja-JP/search.ts": __vite_glob_0_26, "./lang/ja-JP/settings.ts": __vite_glob_0_27, "./lang/ja-JP/songItem.ts": __vite_glob_0_28, "./lang/ja-JP/user.ts": __vite_glob_0_29, "./lang/ko-KR/artist.ts": __vite_glob_0_30, "./lang/ko-KR/common.ts": __vite_glob_0_31, "./lang/ko-KR/comp.ts": __vite_glob_0_32, "./lang/ko-KR/donation.ts": __vite_glob_0_33, "./lang/ko-KR/download.ts": __vite_glob_0_34, "./lang/ko-KR/favorite.ts": __vite_glob_0_35, "./lang/ko-KR/history.ts": __vite_glob_0_36, "./lang/ko-KR/localMusic.ts": __vite_glob_0_37, "./lang/ko-KR/login.ts": __vite_glob_0_38, "./lang/ko-KR/player.ts": __vite_glob_0_39, "./lang/ko-KR/podcast.ts": __vite_glob_0_40, "./lang/ko-KR/search.ts": __vite_glob_0_41, "./lang/ko-KR/settings.ts": __vite_glob_0_42, "./lang/ko-KR/songItem.ts": __vite_glob_0_43, "./lang/ko-KR/user.ts": __vite_glob_0_44, "./lang/zh-CN/artist.ts": __vite_glob_0_45, "./lang/zh-CN/common.ts": __vite_glob_0_46, "./lang/zh-CN/comp.ts": __vite_glob_0_47, "./lang/zh-CN/donation.ts": __vite_glob_0_48, "./lang/zh-CN/download.ts": __vite_glob_0_49, "./lang/zh-CN/favorite.ts": __vite_glob_0_50, "./lang/zh-CN/history.ts": __vite_glob_0_51, "./lang/zh-CN/localMusic.ts": __vite_glob_0_52, "./lang/zh-CN/login.ts": __vite_glob_0_53, "./lang/zh-CN/player.ts": __vite_glob_0_54, "./lang/zh-CN/podcast.ts": __vite_glob_0_55, "./lang/zh-CN/search.ts": __vite_glob_0_56, "./lang/zh-CN/settings.ts": __vite_glob_0_57, "./lang/zh-CN/songItem.ts": __vite_glob_0_58, "./lang/zh-CN/user.ts": __vite_glob_0_59, "./lang/zh-Hant/artist.ts": __vite_glob_0_60, "./lang/zh-Hant/common.ts": __vite_glob_0_61, "./lang/zh-Hant/comp.ts": __vite_glob_0_62, "./lang/zh-Hant/donation.ts": __vite_glob_0_63, "./lang/zh-Hant/download.ts": __vite_glob_0_64, "./lang/zh-Hant/favorite.ts": __vite_glob_0_65, "./lang/zh-Hant/history.ts": __vite_glob_0_66, "./lang/zh-Hant/localMusic.ts": __vite_glob_0_67, "./lang/zh-Hant/login.ts": __vite_glob_0_68, "./lang/zh-Hant/player.ts": __vite_glob_0_69, "./lang/zh-Hant/podcast.ts": __vite_glob_0_70, "./lang/zh-Hant/search.ts": __vite_glob_0_71, "./lang/zh-Hant/settings.ts": __vite_glob_0_72, "./lang/zh-Hant/songItem.ts": __vite_glob_0_73, "./lang/zh-Hant/user.ts": __vite_glob_0_74 });
const buildLanguageMessages = () => {
  const messages2 = {};
  Object.entries(allLangModules).forEach(([path2, module2]) => {
    const match2 = path2.match(/\.\/lang\/([^/]+)\/([^/]+)\.ts$/);
    if (match2) {
      const [, langCode, moduleName] = match2;
      if (moduleName !== "index") {
        if (!messages2[langCode]) {
          messages2[langCode] = {};
        }
        messages2[langCode][moduleName] = module2.default;
      }
    }
  });
  return messages2;
};
const getSupportedLanguages = () => {
  const messages2 = buildLanguageMessages();
  return Object.keys(messages2);
};
const getLanguageDisplayNames = () => {
  return LANGUAGE_DISPLAY_NAMES;
};
const getLanguageOptions = () => {
  const supportedLanguages = getSupportedLanguages();
  const displayNames = getLanguageDisplayNames();
  const sortedLanguages = supportedLanguages.sort((a, b) => {
    const priorityA = LANGUAGE_PRIORITY[a] || 999;
    const priorityB = LANGUAGE_PRIORITY[b] || 999;
    return priorityA - priorityB;
  });
  return sortedLanguages.map((lang) => ({
    label: displayNames[lang] || lang,
    value: lang
  }));
};
const messages = buildLanguageMessages();
const mainI18n = {
  global: {
    currentLocale: DEFAULT_LANGUAGE,
    get locale() {
      return this.currentLocale;
    },
    set locale(value) {
      this.currentLocale = value;
    },
    t(key) {
      const keys = key.split(".");
      let current = messages[this.currentLocale];
      for (const k of keys) {
        if (current[k] === void 0) {
          return key;
        }
        current = current[k];
      }
      return current;
    },
    messages
  }
};
const store$4 = new Store();
let lyricWindow = null;
let isDragging = false;
let originalSize = { width: 0, height: 0 };
const createWin = () => {
  console.log("Creating lyric window");
  const windowBounds = store$4.get("lyricWindowBounds") || {};
  const { x, y, width, height, displayId } = windowBounds;
  const displays = electron.screen.getAllDisplays();
  let isValidPosition = false;
  let targetDisplay = displays[0];
  if (displayId) {
    const matchedDisplay = displays.find((d) => d.id === displayId);
    if (matchedDisplay) {
      targetDisplay = matchedDisplay;
      console.log("Found matching display by ID:", displayId);
    }
  }
  if (x !== void 0 && y !== void 0) {
    for (const display of displays) {
      const { bounds } = display;
      if (x >= bounds.x - 50 && // 允许一点偏移，避免卡在边缘
      x < bounds.x + bounds.width + 50 && y >= bounds.y - 50 && y < bounds.y + bounds.height + 50) {
        isValidPosition = true;
        targetDisplay = display;
        break;
      }
    }
  }
  const defaultWidth = 800;
  const defaultHeight = 200;
  const maxWidth = 1600;
  const maxHeight = 800;
  const validWidth = width && width > 0 && width <= maxWidth ? width : defaultWidth;
  const validHeight = height && height > 0 && height <= maxHeight ? height : defaultHeight;
  let windowX = isValidPosition ? x : void 0;
  let windowY = isValidPosition ? y : void 0;
  if (windowX === void 0 || windowY === void 0) {
    windowX = targetDisplay.bounds.x + (targetDisplay.bounds.width - validWidth) / 2;
    windowY = targetDisplay.bounds.y + (targetDisplay.bounds.height - validHeight) / 2;
  }
  lyricWindow = new electron.BrowserWindow({
    width: validWidth,
    height: validHeight,
    x: windowX,
    y: windowY,
    frame: false,
    show: false,
    transparent: true,
    opacity: 1,
    hasShadow: false,
    alwaysOnTop: true,
    resizable: true,
    roundedCorners: false,
    titleBarStyle: "hidden",
    titleBarOverlay: false,
    // 添加跨屏幕支持选项
    webPreferences: {
      preload: path.join(__dirname, "../preload/index.js"),
      sandbox: false,
      contextIsolation: true
    },
    backgroundColor: "#00000000"
  });
  lyricWindow.on("closed", () => {
    if (lyricWindow) {
      lyricWindow.destroy();
      lyricWindow = null;
    }
  });
  lyricWindow.on("resize", () => {
    if (isDragging) return;
    if (lyricWindow && !lyricWindow.isDestroyed()) {
      const [width2, height2] = lyricWindow.getSize();
      const [x2, y2] = lyricWindow.getPosition();
      store$4.set("lyricWindowBounds", { x: x2, y: y2, width: width2, height: height2 });
    }
  });
  lyricWindow.on("blur", () => lyricWindow && lyricWindow.setMaximizable(false));
  return lyricWindow;
};
const loadLyricWindow = (ipcMain, mainWin) => {
  const showLyricWindow = () => {
    if (lyricWindow && !lyricWindow.isDestroyed()) {
      if (lyricWindow.isMinimized()) {
        lyricWindow.restore();
      }
      lyricWindow.focus();
      lyricWindow.show();
      return true;
    }
    return false;
  };
  ipcMain.on("open-lyric", () => {
    console.log("Received open-lyric request");
    if (showLyricWindow()) {
      return;
    }
    console.log("Creating new lyric window");
    const win = createWin();
    if (!win) {
      console.error("Failed to create lyric window");
      return;
    }
    if (process.env.NODE_ENV === "development") {
      win.webContents.openDevTools({ mode: "detach" });
      win.loadURL(`${process.env.ELECTRON_RENDERER_URL}/#/lyric`);
    } else {
      const distPath = path.resolve(__dirname, "../renderer");
      win.loadURL(`file://${distPath}/index.html#/lyric`);
    }
    win.setMinimumSize(600, 200);
    win.setSkipTaskbar(true);
    win.once("ready-to-show", () => {
      console.log("Lyric window ready to show");
      win.show();
    });
  });
  ipcMain.on("lyric-ready", () => {
    if (mainWin && !mainWin.isDestroyed()) {
      mainWin.webContents.send("lyric-window-ready");
    }
  });
  ipcMain.on("send-lyric", (_, data) => {
    if (lyricWindow && !lyricWindow.isDestroyed()) {
      try {
        lyricWindow.webContents.send("receive-lyric", data);
      } catch (error) {
        console.error("Error processing lyric data:", error);
      }
    }
  });
  ipcMain.on("top-lyric", (_, data) => {
    if (lyricWindow && !lyricWindow.isDestroyed()) {
      lyricWindow.setAlwaysOnTop(data);
    }
  });
  ipcMain.on("close-lyric", () => {
    if (lyricWindow && !lyricWindow.isDestroyed()) {
      lyricWindow.webContents.send("lyric-window-close");
      mainWin.webContents.send("lyric-control-back", "close");
      mainWin.webContents.send("lyric-window-closed");
      lyricWindow.destroy();
      lyricWindow = null;
    }
  });
  ipcMain.on("mouseenter-lyric", () => {
    if (lyricWindow && !lyricWindow.isDestroyed()) {
      lyricWindow.setIgnoreMouseEvents(true);
    }
  });
  ipcMain.on("mouseleave-lyric", () => {
    if (lyricWindow && !lyricWindow.isDestroyed()) {
      lyricWindow.setIgnoreMouseEvents(false);
    }
  });
  ipcMain.on("lyric-drag-start", () => {
    isDragging = true;
    if (lyricWindow && !lyricWindow.isDestroyed()) {
      const [width, height] = lyricWindow.getSize();
      originalSize = { width, height };
    }
  });
  ipcMain.on("lyric-drag-end", () => {
    isDragging = false;
    if (lyricWindow && !lyricWindow.isDestroyed()) {
      lyricWindow.setSize(originalSize.width, originalSize.height);
    }
  });
  ipcMain.on("lyric-drag-move", (_, { deltaX, deltaY }) => {
    if (!lyricWindow || lyricWindow.isDestroyed() || !isDragging) return;
    const [currentX, currentY] = lyricWindow.getPosition();
    const windowWidth = originalSize.width;
    const windowHeight = originalSize.height;
    const newX = currentX + deltaX;
    const newY = currentY + deltaY;
    try {
      const mousePoint = electron.screen.getCursorScreenPoint();
      const currentDisplay = electron.screen.getDisplayNearestPoint(mousePoint);
      lyricWindow.setBounds(
        {
          x: newX,
          y: newY,
          width: windowWidth,
          height: windowHeight
        },
        false
      );
      const windowBounds = {
        x: newX,
        y: newY,
        width: windowWidth,
        height: windowHeight,
        displayId: currentDisplay.id
        // 记录当前显示器ID，有助于多屏幕处理
      };
      store$4.set("lyricWindowBounds", windowBounds);
    } catch (error) {
      console.error("Error during window drag:", error);
      lyricWindow.setPosition(newX, newY);
    }
  });
  ipcMain.on("set-ignore-mouse", (_, shouldIgnore) => {
    if (!lyricWindow || lyricWindow.isDestroyed()) return;
    lyricWindow.setIgnoreMouseEvents(shouldIgnore, { forward: true });
  });
  ipcMain.on("control-back", (_, command) => {
    console.log("command", command);
    if (mainWin && !mainWin.isDestroyed()) {
      console.log("Sending control-back command:", command);
      mainWin.webContents.send("lyric-control-back", command);
    }
  });
};
function bind(fn, thisArg) {
  return function wrap() {
    return fn.apply(thisArg, arguments);
  };
}
const { toString } = Object.prototype;
const { getPrototypeOf } = Object;
const { iterator, toStringTag } = Symbol;
const kindOf = /* @__PURE__ */ ((cache) => (thing) => {
  const str = toString.call(thing);
  return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null));
const kindOfTest = (type) => {
  type = type.toLowerCase();
  return (thing) => kindOf(thing) === type;
};
const typeOfTest = (type) => (thing) => typeof thing === type;
const { isArray } = Array;
const isUndefined = typeOfTest("undefined");
function isBuffer(val) {
  return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && isFunction$1(val.constructor.isBuffer) && val.constructor.isBuffer(val);
}
const isArrayBuffer = kindOfTest("ArrayBuffer");
function isArrayBufferView(val) {
  let result;
  if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
    result = ArrayBuffer.isView(val);
  } else {
    result = val && val.buffer && isArrayBuffer(val.buffer);
  }
  return result;
}
const isString = typeOfTest("string");
const isFunction$1 = typeOfTest("function");
const isNumber = typeOfTest("number");
const isObject = (thing) => thing !== null && typeof thing === "object";
const isBoolean = (thing) => thing === true || thing === false;
const isPlainObject = (val) => {
  if (kindOf(val) !== "object") {
    return false;
  }
  const prototype2 = getPrototypeOf(val);
  return (prototype2 === null || prototype2 === Object.prototype || Object.getPrototypeOf(prototype2) === null) && !(toStringTag in val) && !(iterator in val);
};
const isEmptyObject = (val) => {
  if (!isObject(val) || isBuffer(val)) {
    return false;
  }
  try {
    return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
  } catch (e) {
    return false;
  }
};
const isDate = kindOfTest("Date");
const isFile = kindOfTest("File");
const isReactNativeBlob = (value) => {
  return !!(value && typeof value.uri !== "undefined");
};
const isReactNative = (formData) => formData && typeof formData.getParts !== "undefined";
const isBlob = kindOfTest("Blob");
const isFileList = kindOfTest("FileList");
const isStream = (val) => isObject(val) && isFunction$1(val.pipe);
function getGlobal() {
  if (typeof globalThis !== "undefined") return globalThis;
  if (typeof self !== "undefined") return self;
  if (typeof window !== "undefined") return window;
  if (typeof global !== "undefined") return global;
  return {};
}
const G = getGlobal();
const FormDataCtor = typeof G.FormData !== "undefined" ? G.FormData : void 0;
const isFormData = (thing) => {
  let kind;
  return thing && (FormDataCtor && thing instanceof FormDataCtor || isFunction$1(thing.append) && ((kind = kindOf(thing)) === "formdata" || // detect form-data instance
  kind === "object" && isFunction$1(thing.toString) && thing.toString() === "[object FormData]"));
};
const isURLSearchParams = kindOfTest("URLSearchParams");
const [isReadableStream, isRequest, isResponse, isHeaders] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(kindOfTest);
const trim = (str) => {
  return str.trim ? str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
};
function forEach(obj, fn, { allOwnKeys = false } = {}) {
  if (obj === null || typeof obj === "undefined") {
    return;
  }
  let i;
  let l;
  if (typeof obj !== "object") {
    obj = [obj];
  }
  if (isArray(obj)) {
    for (i = 0, l = obj.length; i < l; i++) {
      fn.call(null, obj[i], i, obj);
    }
  } else {
    if (isBuffer(obj)) {
      return;
    }
    const keys = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
    const len = keys.length;
    let key;
    for (i = 0; i < len; i++) {
      key = keys[i];
      fn.call(null, obj[key], key, obj);
    }
  }
}
function findKey(obj, key) {
  if (isBuffer(obj)) {
    return null;
  }
  key = key.toLowerCase();
  const keys = Object.keys(obj);
  let i = keys.length;
  let _key;
  while (i-- > 0) {
    _key = keys[i];
    if (key === _key.toLowerCase()) {
      return _key;
    }
  }
  return null;
}
const _global = (() => {
  if (typeof globalThis !== "undefined") return globalThis;
  return typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
})();
const isContextDefined = (context) => !isUndefined(context) && context !== _global;
function merge() {
  const { caseless, skipUndefined } = isContextDefined(this) && this || {};
  const result = {};
  const assignValue = (val, key) => {
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      return;
    }
    const targetKey = caseless && findKey(result, key) || key;
    if (isPlainObject(result[targetKey]) && isPlainObject(val)) {
      result[targetKey] = merge(result[targetKey], val);
    } else if (isPlainObject(val)) {
      result[targetKey] = merge({}, val);
    } else if (isArray(val)) {
      result[targetKey] = val.slice();
    } else if (!skipUndefined || !isUndefined(val)) {
      result[targetKey] = val;
    }
  };
  for (let i = 0, l = arguments.length; i < l; i++) {
    arguments[i] && forEach(arguments[i], assignValue);
  }
  return result;
}
const extend = (a, b, thisArg, { allOwnKeys } = {}) => {
  forEach(
    b,
    (val, key) => {
      if (thisArg && isFunction$1(val)) {
        Object.defineProperty(a, key, {
          value: bind(val, thisArg),
          writable: true,
          enumerable: true,
          configurable: true
        });
      } else {
        Object.defineProperty(a, key, {
          value: val,
          writable: true,
          enumerable: true,
          configurable: true
        });
      }
    },
    { allOwnKeys }
  );
  return a;
};
const stripBOM = (content) => {
  if (content.charCodeAt(0) === 65279) {
    content = content.slice(1);
  }
  return content;
};
const inherits = (constructor, superConstructor, props, descriptors) => {
  constructor.prototype = Object.create(superConstructor.prototype, descriptors);
  Object.defineProperty(constructor.prototype, "constructor", {
    value: constructor,
    writable: true,
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(constructor, "super", {
    value: superConstructor.prototype
  });
  props && Object.assign(constructor.prototype, props);
};
const toFlatObject = (sourceObj, destObj, filter2, propFilter) => {
  let props;
  let i;
  let prop;
  const merged = {};
  destObj = destObj || {};
  if (sourceObj == null) return destObj;
  do {
    props = Object.getOwnPropertyNames(sourceObj);
    i = props.length;
    while (i-- > 0) {
      prop = props[i];
      if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
        destObj[prop] = sourceObj[prop];
        merged[prop] = true;
      }
    }
    sourceObj = filter2 !== false && getPrototypeOf(sourceObj);
  } while (sourceObj && (!filter2 || filter2(sourceObj, destObj)) && sourceObj !== Object.prototype);
  return destObj;
};
const endsWith = (str, searchString, position) => {
  str = String(str);
  if (position === void 0 || position > str.length) {
    position = str.length;
  }
  position -= searchString.length;
  const lastIndex = str.indexOf(searchString, position);
  return lastIndex !== -1 && lastIndex === position;
};
const toArray = (thing) => {
  if (!thing) return null;
  if (isArray(thing)) return thing;
  let i = thing.length;
  if (!isNumber(i)) return null;
  const arr = new Array(i);
  while (i-- > 0) {
    arr[i] = thing[i];
  }
  return arr;
};
const isTypedArray = /* @__PURE__ */ ((TypedArray) => {
  return (thing) => {
    return TypedArray && thing instanceof TypedArray;
  };
})(typeof Uint8Array !== "undefined" && getPrototypeOf(Uint8Array));
const forEachEntry = (obj, fn) => {
  const generator = obj && obj[iterator];
  const _iterator = generator.call(obj);
  let result;
  while ((result = _iterator.next()) && !result.done) {
    const pair = result.value;
    fn.call(obj, pair[0], pair[1]);
  }
};
const matchAll = (regExp, str) => {
  let matches;
  const arr = [];
  while ((matches = regExp.exec(str)) !== null) {
    arr.push(matches);
  }
  return arr;
};
const isHTMLForm = kindOfTest("HTMLFormElement");
const toCamelCase = (str) => {
  return str.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function replacer(m, p1, p2) {
    return p1.toUpperCase() + p2;
  });
};
const hasOwnProperty = (({ hasOwnProperty: hasOwnProperty2 }) => (obj, prop) => hasOwnProperty2.call(obj, prop))(Object.prototype);
const isRegExp = kindOfTest("RegExp");
const reduceDescriptors = (obj, reducer) => {
  const descriptors = Object.getOwnPropertyDescriptors(obj);
  const reducedDescriptors = {};
  forEach(descriptors, (descriptor, name) => {
    let ret;
    if ((ret = reducer(descriptor, name, obj)) !== false) {
      reducedDescriptors[name] = ret || descriptor;
    }
  });
  Object.defineProperties(obj, reducedDescriptors);
};
const freezeMethods = (obj) => {
  reduceDescriptors(obj, (descriptor, name) => {
    if (isFunction$1(obj) && ["arguments", "caller", "callee"].indexOf(name) !== -1) {
      return false;
    }
    const value = obj[name];
    if (!isFunction$1(value)) return;
    descriptor.enumerable = false;
    if ("writable" in descriptor) {
      descriptor.writable = false;
      return;
    }
    if (!descriptor.set) {
      descriptor.set = () => {
        throw Error("Can not rewrite read-only method '" + name + "'");
      };
    }
  });
};
const toObjectSet = (arrayOrString, delimiter) => {
  const obj = {};
  const define = (arr) => {
    arr.forEach((value) => {
      obj[value] = true;
    });
  };
  isArray(arrayOrString) ? define(arrayOrString) : define(String(arrayOrString).split(delimiter));
  return obj;
};
const noop = () => {
};
const toFiniteNumber = (value, defaultValue) => {
  return value != null && Number.isFinite(value = +value) ? value : defaultValue;
};
function isSpecCompliantForm(thing) {
  return !!(thing && isFunction$1(thing.append) && thing[toStringTag] === "FormData" && thing[iterator]);
}
const toJSONObject = (obj) => {
  const stack = new Array(10);
  const visit = (source, i) => {
    if (isObject(source)) {
      if (stack.indexOf(source) >= 0) {
        return;
      }
      if (isBuffer(source)) {
        return source;
      }
      if (!("toJSON" in source)) {
        stack[i] = source;
        const target = isArray(source) ? [] : {};
        forEach(source, (value, key) => {
          const reducedValue = visit(value, i + 1);
          !isUndefined(reducedValue) && (target[key] = reducedValue);
        });
        stack[i] = void 0;
        return target;
      }
    }
    return source;
  };
  return visit(obj, 0);
};
const isAsyncFn = kindOfTest("AsyncFunction");
const isThenable = (thing) => thing && (isObject(thing) || isFunction$1(thing)) && isFunction$1(thing.then) && isFunction$1(thing.catch);
const _setImmediate = ((setImmediateSupported, postMessageSupported) => {
  if (setImmediateSupported) {
    return setImmediate;
  }
  return postMessageSupported ? ((token, callbacks) => {
    _global.addEventListener(
      "message",
      ({ source, data }) => {
        if (source === _global && data === token) {
          callbacks.length && callbacks.shift()();
        }
      },
      false
    );
    return (cb) => {
      callbacks.push(cb);
      _global.postMessage(token, "*");
    };
  })(`axios@${Math.random()}`, []) : (cb) => setTimeout(cb);
})(typeof setImmediate === "function", isFunction$1(_global.postMessage));
const asap = typeof queueMicrotask !== "undefined" ? queueMicrotask.bind(_global) : typeof process !== "undefined" && process.nextTick || _setImmediate;
const isIterable = (thing) => thing != null && isFunction$1(thing[iterator]);
const utils$1 = {
  isArray,
  isArrayBuffer,
  isBuffer,
  isFormData,
  isArrayBufferView,
  isString,
  isNumber,
  isBoolean,
  isObject,
  isPlainObject,
  isEmptyObject,
  isReadableStream,
  isRequest,
  isResponse,
  isHeaders,
  isUndefined,
  isDate,
  isFile,
  isReactNativeBlob,
  isReactNative,
  isBlob,
  isRegExp,
  isFunction: isFunction$1,
  isStream,
  isURLSearchParams,
  isTypedArray,
  isFileList,
  forEach,
  merge,
  extend,
  trim,
  stripBOM,
  inherits,
  toFlatObject,
  kindOf,
  kindOfTest,
  endsWith,
  toArray,
  forEachEntry,
  matchAll,
  isHTMLForm,
  hasOwnProperty,
  hasOwnProp: hasOwnProperty,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors,
  freezeMethods,
  toObjectSet,
  toCamelCase,
  noop,
  toFiniteNumber,
  findKey,
  global: _global,
  isContextDefined,
  isSpecCompliantForm,
  toJSONObject,
  isAsyncFn,
  isThenable,
  setImmediate: _setImmediate,
  asap,
  isIterable
};
let AxiosError$1 = class AxiosError extends Error {
  static from(error, code, config, request, response, customProps) {
    const axiosError = new AxiosError(error.message, code || error.code, config, request, response);
    axiosError.cause = error;
    axiosError.name = error.name;
    if (error.status != null && axiosError.status == null) {
      axiosError.status = error.status;
    }
    customProps && Object.assign(axiosError, customProps);
    return axiosError;
  }
  /**
   * Create an Error with the specified message, config, error code, request and response.
   *
   * @param {string} message The error message.
   * @param {string} [code] The error code (for example, 'ECONNABORTED').
   * @param {Object} [config] The config.
   * @param {Object} [request] The request.
   * @param {Object} [response] The response.
   *
   * @returns {Error} The created error.
   */
  constructor(message, code, config, request, response) {
    super(message);
    Object.defineProperty(this, "message", {
      value: message,
      enumerable: true,
      writable: true,
      configurable: true
    });
    this.name = "AxiosError";
    this.isAxiosError = true;
    code && (this.code = code);
    config && (this.config = config);
    request && (this.request = request);
    if (response) {
      this.response = response;
      this.status = response.status;
    }
  }
  toJSON() {
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: utils$1.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
};
AxiosError$1.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
AxiosError$1.ERR_BAD_OPTION = "ERR_BAD_OPTION";
AxiosError$1.ECONNABORTED = "ECONNABORTED";
AxiosError$1.ETIMEDOUT = "ETIMEDOUT";
AxiosError$1.ERR_NETWORK = "ERR_NETWORK";
AxiosError$1.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
AxiosError$1.ERR_DEPRECATED = "ERR_DEPRECATED";
AxiosError$1.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
AxiosError$1.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
AxiosError$1.ERR_CANCELED = "ERR_CANCELED";
AxiosError$1.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
AxiosError$1.ERR_INVALID_URL = "ERR_INVALID_URL";
function isVisitable(thing) {
  return utils$1.isPlainObject(thing) || utils$1.isArray(thing);
}
function removeBrackets(key) {
  return utils$1.endsWith(key, "[]") ? key.slice(0, -2) : key;
}
function renderKey(path2, key, dots) {
  if (!path2) return key;
  return path2.concat(key).map(function each(token, i) {
    token = removeBrackets(token);
    return !dots && i ? "[" + token + "]" : token;
  }).join(dots ? "." : "");
}
function isFlatArray(arr) {
  return utils$1.isArray(arr) && !arr.some(isVisitable);
}
const predicates = utils$1.toFlatObject(utils$1, {}, null, function filter(prop) {
  return /^is[A-Z]/.test(prop);
});
function toFormData$1(obj, formData, options) {
  if (!utils$1.isObject(obj)) {
    throw new TypeError("target must be an object");
  }
  formData = formData || new (FormData$1 || FormData)();
  options = utils$1.toFlatObject(
    options,
    {
      metaTokens: true,
      dots: false,
      indexes: false
    },
    false,
    function defined(option, source) {
      return !utils$1.isUndefined(source[option]);
    }
  );
  const metaTokens = options.metaTokens;
  const visitor = options.visitor || defaultVisitor;
  const dots = options.dots;
  const indexes = options.indexes;
  const _Blob = options.Blob || typeof Blob !== "undefined" && Blob;
  const useBlob = _Blob && utils$1.isSpecCompliantForm(formData);
  if (!utils$1.isFunction(visitor)) {
    throw new TypeError("visitor must be a function");
  }
  function convertValue(value) {
    if (value === null) return "";
    if (utils$1.isDate(value)) {
      return value.toISOString();
    }
    if (utils$1.isBoolean(value)) {
      return value.toString();
    }
    if (!useBlob && utils$1.isBlob(value)) {
      throw new AxiosError$1("Blob is not supported. Use a Buffer instead.");
    }
    if (utils$1.isArrayBuffer(value) || utils$1.isTypedArray(value)) {
      return useBlob && typeof Blob === "function" ? new Blob([value]) : Buffer.from(value);
    }
    return value;
  }
  function defaultVisitor(value, key, path2) {
    let arr = value;
    if (utils$1.isReactNative(formData) && utils$1.isReactNativeBlob(value)) {
      formData.append(renderKey(path2, key, dots), convertValue(value));
      return false;
    }
    if (value && !path2 && typeof value === "object") {
      if (utils$1.endsWith(key, "{}")) {
        key = metaTokens ? key : key.slice(0, -2);
        value = JSON.stringify(value);
      } else if (utils$1.isArray(value) && isFlatArray(value) || (utils$1.isFileList(value) || utils$1.endsWith(key, "[]")) && (arr = utils$1.toArray(value))) {
        key = removeBrackets(key);
        arr.forEach(function each(el, index) {
          !(utils$1.isUndefined(el) || el === null) && formData.append(
            // eslint-disable-next-line no-nested-ternary
            indexes === true ? renderKey([key], index, dots) : indexes === null ? key : key + "[]",
            convertValue(el)
          );
        });
        return false;
      }
    }
    if (isVisitable(value)) {
      return true;
    }
    formData.append(renderKey(path2, key, dots), convertValue(value));
    return false;
  }
  const stack = [];
  const exposedHelpers = Object.assign(predicates, {
    defaultVisitor,
    convertValue,
    isVisitable
  });
  function build(value, path2) {
    if (utils$1.isUndefined(value)) return;
    if (stack.indexOf(value) !== -1) {
      throw Error("Circular reference detected in " + path2.join("."));
    }
    stack.push(value);
    utils$1.forEach(value, function each(el, key) {
      const result = !(utils$1.isUndefined(el) || el === null) && visitor.call(formData, el, utils$1.isString(key) ? key.trim() : key, path2, exposedHelpers);
      if (result === true) {
        build(el, path2 ? path2.concat(key) : [key]);
      }
    });
    stack.pop();
  }
  if (!utils$1.isObject(obj)) {
    throw new TypeError("data must be an object");
  }
  build(obj);
  return formData;
}
function encode$1(str) {
  const charMap = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0"
  };
  return encodeURIComponent(str).replace(/[!'()~]|%20|%00/g, function replacer(match2) {
    return charMap[match2];
  });
}
function AxiosURLSearchParams(params, options) {
  this._pairs = [];
  params && toFormData$1(params, this, options);
}
const prototype = AxiosURLSearchParams.prototype;
prototype.append = function append(name, value) {
  this._pairs.push([name, value]);
};
prototype.toString = function toString2(encoder) {
  const _encode = encoder ? function(value) {
    return encoder.call(this, value, encode$1);
  } : encode$1;
  return this._pairs.map(function each(pair) {
    return _encode(pair[0]) + "=" + _encode(pair[1]);
  }, "").join("&");
};
function encode(val) {
  return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function buildURL(url, params, options) {
  if (!params) {
    return url;
  }
  const _encode = options && options.encode || encode;
  const _options = utils$1.isFunction(options) ? {
    serialize: options
  } : options;
  const serializeFn = _options && _options.serialize;
  let serializedParams;
  if (serializeFn) {
    serializedParams = serializeFn(params, _options);
  } else {
    serializedParams = utils$1.isURLSearchParams(params) ? params.toString() : new AxiosURLSearchParams(params, _options).toString(_encode);
  }
  if (serializedParams) {
    const hashmarkIndex = url.indexOf("#");
    if (hashmarkIndex !== -1) {
      url = url.slice(0, hashmarkIndex);
    }
    url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
  }
  return url;
}
class InterceptorManager {
  constructor() {
    this.handlers = [];
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   * @param {Object} options The options for the interceptor, synchronous and runWhen
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(fulfilled, rejected, options) {
    this.handlers.push({
      fulfilled,
      rejected,
      synchronous: options ? options.synchronous : false,
      runWhen: options ? options.runWhen : null
    });
    return this.handlers.length - 1;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(id) {
    if (this.handlers[id]) {
      this.handlers[id] = null;
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    if (this.handlers) {
      this.handlers = [];
    }
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(fn) {
    utils$1.forEach(this.handlers, function forEachHandler(h) {
      if (h !== null) {
        fn(h);
      }
    });
  }
}
const transitionalDefaults = {
  silentJSONParsing: true,
  forcedJSONParsing: true,
  clarifyTimeoutError: false,
  legacyInterceptorReqResOrdering: true
};
const URLSearchParams$1 = require$$0.URLSearchParams;
const ALPHA = "abcdefghijklmnopqrstuvwxyz";
const DIGIT = "0123456789";
const ALPHABET = {
  DIGIT,
  ALPHA,
  ALPHA_DIGIT: ALPHA + ALPHA.toUpperCase() + DIGIT
};
const generateString = (size = 16, alphabet = ALPHABET.ALPHA_DIGIT) => {
  let str = "";
  const { length } = alphabet;
  const randomValues = new Uint32Array(size);
  crypto.randomFillSync(randomValues);
  for (let i = 0; i < size; i++) {
    str += alphabet[randomValues[i] % length];
  }
  return str;
};
const platform$1 = {
  isNode: true,
  classes: {
    URLSearchParams: URLSearchParams$1,
    FormData: FormData$1,
    Blob: typeof Blob !== "undefined" && Blob || null
  },
  ALPHABET,
  generateString,
  protocols: ["http", "https", "file", "data"]
};
const hasBrowserEnv = typeof window !== "undefined" && typeof document !== "undefined";
const _navigator = typeof navigator === "object" && navigator || void 0;
const hasStandardBrowserEnv = hasBrowserEnv && (!_navigator || ["ReactNative", "NativeScript", "NS"].indexOf(_navigator.product) < 0);
const hasStandardBrowserWebWorkerEnv = (() => {
  return typeof WorkerGlobalScope !== "undefined" && // eslint-disable-next-line no-undef
  self instanceof WorkerGlobalScope && typeof self.importScripts === "function";
})();
const origin = hasBrowserEnv && window.location.href || "http://localhost";
const utils = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv,
  hasStandardBrowserEnv,
  hasStandardBrowserWebWorkerEnv,
  navigator: _navigator,
  origin
}, Symbol.toStringTag, { value: "Module" }));
const platform = {
  ...utils,
  ...platform$1
};
function toURLEncodedForm(data, options) {
  return toFormData$1(data, new platform.classes.URLSearchParams(), {
    visitor: function(value, key, path2, helpers) {
      if (platform.isNode && utils$1.isBuffer(value)) {
        this.append(key, value.toString("base64"));
        return false;
      }
      return helpers.defaultVisitor.apply(this, arguments);
    },
    ...options
  });
}
function parsePropPath(name) {
  return utils$1.matchAll(/\w+|\[(\w*)]/g, name).map((match2) => {
    return match2[0] === "[]" ? "" : match2[1] || match2[0];
  });
}
function arrayToObject(arr) {
  const obj = {};
  const keys = Object.keys(arr);
  let i;
  const len = keys.length;
  let key;
  for (i = 0; i < len; i++) {
    key = keys[i];
    obj[key] = arr[key];
  }
  return obj;
}
function formDataToJSON(formData) {
  function buildPath(path2, value, target, index) {
    let name = path2[index++];
    if (name === "__proto__") return true;
    const isNumericKey = Number.isFinite(+name);
    const isLast = index >= path2.length;
    name = !name && utils$1.isArray(target) ? target.length : name;
    if (isLast) {
      if (utils$1.hasOwnProp(target, name)) {
        target[name] = [target[name], value];
      } else {
        target[name] = value;
      }
      return !isNumericKey;
    }
    if (!target[name] || !utils$1.isObject(target[name])) {
      target[name] = [];
    }
    const result = buildPath(path2, value, target[name], index);
    if (result && utils$1.isArray(target[name])) {
      target[name] = arrayToObject(target[name]);
    }
    return !isNumericKey;
  }
  if (utils$1.isFormData(formData) && utils$1.isFunction(formData.entries)) {
    const obj = {};
    utils$1.forEachEntry(formData, (name, value) => {
      buildPath(parsePropPath(name), value, obj, 0);
    });
    return obj;
  }
  return null;
}
function stringifySafely(rawValue, parser, encoder) {
  if (utils$1.isString(rawValue)) {
    try {
      (parser || JSON.parse)(rawValue);
      return utils$1.trim(rawValue);
    } catch (e) {
      if (e.name !== "SyntaxError") {
        throw e;
      }
    }
  }
  return (encoder || JSON.stringify)(rawValue);
}
const defaults = {
  transitional: transitionalDefaults,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function transformRequest(data, headers) {
      const contentType = headers.getContentType() || "";
      const hasJSONContentType = contentType.indexOf("application/json") > -1;
      const isObjectPayload = utils$1.isObject(data);
      if (isObjectPayload && utils$1.isHTMLForm(data)) {
        data = new FormData(data);
      }
      const isFormData2 = utils$1.isFormData(data);
      if (isFormData2) {
        return hasJSONContentType ? JSON.stringify(formDataToJSON(data)) : data;
      }
      if (utils$1.isArrayBuffer(data) || utils$1.isBuffer(data) || utils$1.isStream(data) || utils$1.isFile(data) || utils$1.isBlob(data) || utils$1.isReadableStream(data)) {
        return data;
      }
      if (utils$1.isArrayBufferView(data)) {
        return data.buffer;
      }
      if (utils$1.isURLSearchParams(data)) {
        headers.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
        return data.toString();
      }
      let isFileList2;
      if (isObjectPayload) {
        if (contentType.indexOf("application/x-www-form-urlencoded") > -1) {
          return toURLEncodedForm(data, this.formSerializer).toString();
        }
        if ((isFileList2 = utils$1.isFileList(data)) || contentType.indexOf("multipart/form-data") > -1) {
          const _FormData = this.env && this.env.FormData;
          return toFormData$1(
            isFileList2 ? { "files[]": data } : data,
            _FormData && new _FormData(),
            this.formSerializer
          );
        }
      }
      if (isObjectPayload || hasJSONContentType) {
        headers.setContentType("application/json", false);
        return stringifySafely(data);
      }
      return data;
    }
  ],
  transformResponse: [
    function transformResponse(data) {
      const transitional2 = this.transitional || defaults.transitional;
      const forcedJSONParsing = transitional2 && transitional2.forcedJSONParsing;
      const JSONRequested = this.responseType === "json";
      if (utils$1.isResponse(data) || utils$1.isReadableStream(data)) {
        return data;
      }
      if (data && utils$1.isString(data) && (forcedJSONParsing && !this.responseType || JSONRequested)) {
        const silentJSONParsing = transitional2 && transitional2.silentJSONParsing;
        const strictJSONParsing = !silentJSONParsing && JSONRequested;
        try {
          return JSON.parse(data, this.parseReviver);
        } catch (e) {
          if (strictJSONParsing) {
            if (e.name === "SyntaxError") {
              throw AxiosError$1.from(e, AxiosError$1.ERR_BAD_RESPONSE, this, null, this.response);
            }
            throw e;
          }
        }
      }
      return data;
    }
  ],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: platform.classes.FormData,
    Blob: platform.classes.Blob
  },
  validateStatus: function validateStatus(status) {
    return status >= 200 && status < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
utils$1.forEach(["delete", "get", "head", "post", "put", "patch"], (method) => {
  defaults.headers[method] = {};
});
const ignoreDuplicateOf = utils$1.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]);
const parseHeaders = (rawHeaders) => {
  const parsed = {};
  let key;
  let val;
  let i;
  rawHeaders && rawHeaders.split("\n").forEach(function parser(line) {
    i = line.indexOf(":");
    key = line.substring(0, i).trim().toLowerCase();
    val = line.substring(i + 1).trim();
    if (!key || parsed[key] && ignoreDuplicateOf[key]) {
      return;
    }
    if (key === "set-cookie") {
      if (parsed[key]) {
        parsed[key].push(val);
      } else {
        parsed[key] = [val];
      }
    } else {
      parsed[key] = parsed[key] ? parsed[key] + ", " + val : val;
    }
  });
  return parsed;
};
const $internals = Symbol("internals");
function normalizeHeader(header) {
  return header && String(header).trim().toLowerCase();
}
function normalizeValue(value) {
  if (value === false || value == null) {
    return value;
  }
  return utils$1.isArray(value) ? value.map(normalizeValue) : String(value);
}
function parseTokens(str) {
  const tokens = /* @__PURE__ */ Object.create(null);
  const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let match2;
  while (match2 = tokensRE.exec(str)) {
    tokens[match2[1]] = match2[2];
  }
  return tokens;
}
const isValidHeaderName = (str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());
function matchHeaderValue(context, value, header, filter2, isHeaderNameFilter) {
  if (utils$1.isFunction(filter2)) {
    return filter2.call(this, value, header);
  }
  if (isHeaderNameFilter) {
    value = header;
  }
  if (!utils$1.isString(value)) return;
  if (utils$1.isString(filter2)) {
    return value.indexOf(filter2) !== -1;
  }
  if (utils$1.isRegExp(filter2)) {
    return filter2.test(value);
  }
}
function formatHeader(header) {
  return header.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str) => {
    return char.toUpperCase() + str;
  });
}
function buildAccessors(obj, header) {
  const accessorName = utils$1.toCamelCase(" " + header);
  ["get", "set", "has"].forEach((methodName) => {
    Object.defineProperty(obj, methodName + accessorName, {
      value: function(arg1, arg2, arg3) {
        return this[methodName].call(this, header, arg1, arg2, arg3);
      },
      configurable: true
    });
  });
}
let AxiosHeaders$1 = class AxiosHeaders {
  constructor(headers) {
    headers && this.set(headers);
  }
  set(header, valueOrRewrite, rewrite) {
    const self2 = this;
    function setHeader(_value, _header, _rewrite) {
      const lHeader = normalizeHeader(_header);
      if (!lHeader) {
        throw new Error("header name must be a non-empty string");
      }
      const key = utils$1.findKey(self2, lHeader);
      if (!key || self2[key] === void 0 || _rewrite === true || _rewrite === void 0 && self2[key] !== false) {
        self2[key || _header] = normalizeValue(_value);
      }
    }
    const setHeaders = (headers, _rewrite) => utils$1.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));
    if (utils$1.isPlainObject(header) || header instanceof this.constructor) {
      setHeaders(header, valueOrRewrite);
    } else if (utils$1.isString(header) && (header = header.trim()) && !isValidHeaderName(header)) {
      setHeaders(parseHeaders(header), valueOrRewrite);
    } else if (utils$1.isObject(header) && utils$1.isIterable(header)) {
      let obj = {}, dest, key;
      for (const entry of header) {
        if (!utils$1.isArray(entry)) {
          throw TypeError("Object iterator must return a key-value pair");
        }
        obj[key = entry[0]] = (dest = obj[key]) ? utils$1.isArray(dest) ? [...dest, entry[1]] : [dest, entry[1]] : entry[1];
      }
      setHeaders(obj, valueOrRewrite);
    } else {
      header != null && setHeader(valueOrRewrite, header, rewrite);
    }
    return this;
  }
  get(header, parser) {
    header = normalizeHeader(header);
    if (header) {
      const key = utils$1.findKey(this, header);
      if (key) {
        const value = this[key];
        if (!parser) {
          return value;
        }
        if (parser === true) {
          return parseTokens(value);
        }
        if (utils$1.isFunction(parser)) {
          return parser.call(this, value, key);
        }
        if (utils$1.isRegExp(parser)) {
          return parser.exec(value);
        }
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(header, matcher) {
    header = normalizeHeader(header);
    if (header) {
      const key = utils$1.findKey(this, header);
      return !!(key && this[key] !== void 0 && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
    }
    return false;
  }
  delete(header, matcher) {
    const self2 = this;
    let deleted = false;
    function deleteHeader(_header) {
      _header = normalizeHeader(_header);
      if (_header) {
        const key = utils$1.findKey(self2, _header);
        if (key && (!matcher || matchHeaderValue(self2, self2[key], key, matcher))) {
          delete self2[key];
          deleted = true;
        }
      }
    }
    if (utils$1.isArray(header)) {
      header.forEach(deleteHeader);
    } else {
      deleteHeader(header);
    }
    return deleted;
  }
  clear(matcher) {
    const keys = Object.keys(this);
    let i = keys.length;
    let deleted = false;
    while (i--) {
      const key = keys[i];
      if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
        delete this[key];
        deleted = true;
      }
    }
    return deleted;
  }
  normalize(format) {
    const self2 = this;
    const headers = {};
    utils$1.forEach(this, (value, header) => {
      const key = utils$1.findKey(headers, header);
      if (key) {
        self2[key] = normalizeValue(value);
        delete self2[header];
        return;
      }
      const normalized = format ? formatHeader(header) : String(header).trim();
      if (normalized !== header) {
        delete self2[header];
      }
      self2[normalized] = normalizeValue(value);
      headers[normalized] = true;
    });
    return this;
  }
  concat(...targets) {
    return this.constructor.concat(this, ...targets);
  }
  toJSON(asStrings) {
    const obj = /* @__PURE__ */ Object.create(null);
    utils$1.forEach(this, (value, header) => {
      value != null && value !== false && (obj[header] = asStrings && utils$1.isArray(value) ? value.join(", ") : value);
    });
    return obj;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([header, value]) => header + ": " + value).join("\n");
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(thing) {
    return thing instanceof this ? thing : new this(thing);
  }
  static concat(first, ...targets) {
    const computed = new this(first);
    targets.forEach((target) => computed.set(target));
    return computed;
  }
  static accessor(header) {
    const internals = this[$internals] = this[$internals] = {
      accessors: {}
    };
    const accessors = internals.accessors;
    const prototype2 = this.prototype;
    function defineAccessor(_header) {
      const lHeader = normalizeHeader(_header);
      if (!accessors[lHeader]) {
        buildAccessors(prototype2, _header);
        accessors[lHeader] = true;
      }
    }
    utils$1.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
    return this;
  }
};
AxiosHeaders$1.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
utils$1.reduceDescriptors(AxiosHeaders$1.prototype, ({ value }, key) => {
  let mapped = key[0].toUpperCase() + key.slice(1);
  return {
    get: () => value,
    set(headerValue) {
      this[mapped] = headerValue;
    }
  };
});
utils$1.freezeMethods(AxiosHeaders$1);
function transformData(fns, response) {
  const config = this || defaults;
  const context = response || config;
  const headers = AxiosHeaders$1.from(context.headers);
  let data = context.data;
  utils$1.forEach(fns, function transform(fn) {
    data = fn.call(config, data, headers.normalize(), response ? response.status : void 0);
  });
  headers.normalize();
  return data;
}
function isCancel$1(value) {
  return !!(value && value.__CANCEL__);
}
let CanceledError$1 = class CanceledError extends AxiosError$1 {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(message, config, request) {
    super(message == null ? "canceled" : message, AxiosError$1.ERR_CANCELED, config, request);
    this.name = "CanceledError";
    this.__CANCEL__ = true;
  }
};
function settle(resolve, reject, response) {
  const validateStatus2 = response.config.validateStatus;
  if (!response.status || !validateStatus2 || validateStatus2(response.status)) {
    resolve(response);
  } else {
    reject(
      new AxiosError$1(
        "Request failed with status code " + response.status,
        [AxiosError$1.ERR_BAD_REQUEST, AxiosError$1.ERR_BAD_RESPONSE][Math.floor(response.status / 100) - 4],
        response.config,
        response.request,
        response
      )
    );
  }
}
function isAbsoluteURL(url) {
  if (typeof url !== "string") {
    return false;
  }
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
}
function combineURLs(baseURL, relativeURL) {
  return relativeURL ? baseURL.replace(/\/?\/$/, "") + "/" + relativeURL.replace(/^\/+/, "") : baseURL;
}
function buildFullPath(baseURL, requestedURL, allowAbsoluteUrls) {
  let isRelativeUrl = !isAbsoluteURL(requestedURL);
  if (baseURL && (isRelativeUrl || allowAbsoluteUrls == false)) {
    return combineURLs(baseURL, requestedURL);
  }
  return requestedURL;
}
function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
}
var proxyFromEnv$1 = {};
var hasRequiredProxyFromEnv;
function requireProxyFromEnv() {
  if (hasRequiredProxyFromEnv) return proxyFromEnv$1;
  hasRequiredProxyFromEnv = 1;
  var parseUrl = require$$0.parse;
  var DEFAULT_PORTS = {
    ftp: 21,
    gopher: 70,
    http: 80,
    https: 443,
    ws: 80,
    wss: 443
  };
  var stringEndsWith = String.prototype.endsWith || function(s) {
    return s.length <= this.length && this.indexOf(s, this.length - s.length) !== -1;
  };
  function getProxyForUrl(url) {
    var parsedUrl = typeof url === "string" ? parseUrl(url) : url || {};
    var proto = parsedUrl.protocol;
    var hostname = parsedUrl.host;
    var port = parsedUrl.port;
    if (typeof hostname !== "string" || !hostname || typeof proto !== "string") {
      return "";
    }
    proto = proto.split(":", 1)[0];
    hostname = hostname.replace(/:\d*$/, "");
    port = parseInt(port) || DEFAULT_PORTS[proto] || 0;
    if (!shouldProxy(hostname, port)) {
      return "";
    }
    var proxy = getEnv("npm_config_" + proto + "_proxy") || getEnv(proto + "_proxy") || getEnv("npm_config_proxy") || getEnv("all_proxy");
    if (proxy && proxy.indexOf("://") === -1) {
      proxy = proto + "://" + proxy;
    }
    return proxy;
  }
  function shouldProxy(hostname, port) {
    var NO_PROXY = (getEnv("npm_config_no_proxy") || getEnv("no_proxy")).toLowerCase();
    if (!NO_PROXY) {
      return true;
    }
    if (NO_PROXY === "*") {
      return false;
    }
    return NO_PROXY.split(/[,\s]/).every(function(proxy) {
      if (!proxy) {
        return true;
      }
      var parsedProxy = proxy.match(/^(.+):(\d+)$/);
      var parsedProxyHostname = parsedProxy ? parsedProxy[1] : proxy;
      var parsedProxyPort = parsedProxy ? parseInt(parsedProxy[2]) : 0;
      if (parsedProxyPort && parsedProxyPort !== port) {
        return true;
      }
      if (!/^[.*]/.test(parsedProxyHostname)) {
        return hostname !== parsedProxyHostname;
      }
      if (parsedProxyHostname.charAt(0) === "*") {
        parsedProxyHostname = parsedProxyHostname.slice(1);
      }
      return !stringEndsWith.call(hostname, parsedProxyHostname);
    });
  }
  function getEnv(key) {
    return process.env[key.toLowerCase()] || process.env[key.toUpperCase()] || "";
  }
  proxyFromEnv$1.getProxyForUrl = getProxyForUrl;
  return proxyFromEnv$1;
}
var proxyFromEnvExports = requireProxyFromEnv();
const proxyFromEnv = /* @__PURE__ */ getDefaultExportFromCjs(proxyFromEnvExports);
var followRedirects$1 = { exports: {} };
var src = { exports: {} };
var browser = { exports: {} };
var ms;
var hasRequiredMs;
function requireMs() {
  if (hasRequiredMs) return ms;
  hasRequiredMs = 1;
  var s = 1e3;
  var m = s * 60;
  var h = m * 60;
  var d = h * 24;
  var w = d * 7;
  var y = d * 365.25;
  ms = function(val, options) {
    options = options || {};
    var type = typeof val;
    if (type === "string" && val.length > 0) {
      return parse(val);
    } else if (type === "number" && isFinite(val)) {
      return options.long ? fmtLong(val) : fmtShort(val);
    }
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
    );
  };
  function parse(str) {
    str = String(str);
    if (str.length > 100) {
      return;
    }
    var match2 = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
      str
    );
    if (!match2) {
      return;
    }
    var n = parseFloat(match2[1]);
    var type = (match2[2] || "ms").toLowerCase();
    switch (type) {
      case "years":
      case "year":
      case "yrs":
      case "yr":
      case "y":
        return n * y;
      case "weeks":
      case "week":
      case "w":
        return n * w;
      case "days":
      case "day":
      case "d":
        return n * d;
      case "hours":
      case "hour":
      case "hrs":
      case "hr":
      case "h":
        return n * h;
      case "minutes":
      case "minute":
      case "mins":
      case "min":
      case "m":
        return n * m;
      case "seconds":
      case "second":
      case "secs":
      case "sec":
      case "s":
        return n * s;
      case "milliseconds":
      case "millisecond":
      case "msecs":
      case "msec":
      case "ms":
        return n;
      default:
        return void 0;
    }
  }
  function fmtShort(ms2) {
    var msAbs = Math.abs(ms2);
    if (msAbs >= d) {
      return Math.round(ms2 / d) + "d";
    }
    if (msAbs >= h) {
      return Math.round(ms2 / h) + "h";
    }
    if (msAbs >= m) {
      return Math.round(ms2 / m) + "m";
    }
    if (msAbs >= s) {
      return Math.round(ms2 / s) + "s";
    }
    return ms2 + "ms";
  }
  function fmtLong(ms2) {
    var msAbs = Math.abs(ms2);
    if (msAbs >= d) {
      return plural(ms2, msAbs, d, "day");
    }
    if (msAbs >= h) {
      return plural(ms2, msAbs, h, "hour");
    }
    if (msAbs >= m) {
      return plural(ms2, msAbs, m, "minute");
    }
    if (msAbs >= s) {
      return plural(ms2, msAbs, s, "second");
    }
    return ms2 + " ms";
  }
  function plural(ms2, msAbs, n, name) {
    var isPlural = msAbs >= n * 1.5;
    return Math.round(ms2 / n) + " " + name + (isPlural ? "s" : "");
  }
  return ms;
}
var common;
var hasRequiredCommon;
function requireCommon() {
  if (hasRequiredCommon) return common;
  hasRequiredCommon = 1;
  function setup(env) {
    createDebug.debug = createDebug;
    createDebug.default = createDebug;
    createDebug.coerce = coerce;
    createDebug.disable = disable;
    createDebug.enable = enable;
    createDebug.enabled = enabled;
    createDebug.humanize = requireMs();
    createDebug.destroy = destroy;
    Object.keys(env).forEach((key) => {
      createDebug[key] = env[key];
    });
    createDebug.names = [];
    createDebug.skips = [];
    createDebug.formatters = {};
    function selectColor(namespace) {
      let hash = 0;
      for (let i = 0; i < namespace.length; i++) {
        hash = (hash << 5) - hash + namespace.charCodeAt(i);
        hash |= 0;
      }
      return createDebug.colors[Math.abs(hash) % createDebug.colors.length];
    }
    createDebug.selectColor = selectColor;
    function createDebug(namespace) {
      let prevTime;
      let enableOverride = null;
      let namespacesCache;
      let enabledCache;
      function debug(...args) {
        if (!debug.enabled) {
          return;
        }
        const self2 = debug;
        const curr = Number(/* @__PURE__ */ new Date());
        const ms2 = curr - (prevTime || curr);
        self2.diff = ms2;
        self2.prev = prevTime;
        self2.curr = curr;
        prevTime = curr;
        args[0] = createDebug.coerce(args[0]);
        if (typeof args[0] !== "string") {
          args.unshift("%O");
        }
        let index = 0;
        args[0] = args[0].replace(/%([a-zA-Z%])/g, (match2, format) => {
          if (match2 === "%%") {
            return "%";
          }
          index++;
          const formatter = createDebug.formatters[format];
          if (typeof formatter === "function") {
            const val = args[index];
            match2 = formatter.call(self2, val);
            args.splice(index, 1);
            index--;
          }
          return match2;
        });
        createDebug.formatArgs.call(self2, args);
        const logFn = self2.log || createDebug.log;
        logFn.apply(self2, args);
      }
      debug.namespace = namespace;
      debug.useColors = createDebug.useColors();
      debug.color = createDebug.selectColor(namespace);
      debug.extend = extend2;
      debug.destroy = createDebug.destroy;
      Object.defineProperty(debug, "enabled", {
        enumerable: true,
        configurable: false,
        get: () => {
          if (enableOverride !== null) {
            return enableOverride;
          }
          if (namespacesCache !== createDebug.namespaces) {
            namespacesCache = createDebug.namespaces;
            enabledCache = createDebug.enabled(namespace);
          }
          return enabledCache;
        },
        set: (v) => {
          enableOverride = v;
        }
      });
      if (typeof createDebug.init === "function") {
        createDebug.init(debug);
      }
      return debug;
    }
    function extend2(namespace, delimiter) {
      const newDebug = createDebug(this.namespace + (typeof delimiter === "undefined" ? ":" : delimiter) + namespace);
      newDebug.log = this.log;
      return newDebug;
    }
    function enable(namespaces) {
      createDebug.save(namespaces);
      createDebug.namespaces = namespaces;
      createDebug.names = [];
      createDebug.skips = [];
      const split = (typeof namespaces === "string" ? namespaces : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
      for (const ns of split) {
        if (ns[0] === "-") {
          createDebug.skips.push(ns.slice(1));
        } else {
          createDebug.names.push(ns);
        }
      }
    }
    function matchesTemplate(search2, template) {
      let searchIndex = 0;
      let templateIndex = 0;
      let starIndex = -1;
      let matchIndex = 0;
      while (searchIndex < search2.length) {
        if (templateIndex < template.length && (template[templateIndex] === search2[searchIndex] || template[templateIndex] === "*")) {
          if (template[templateIndex] === "*") {
            starIndex = templateIndex;
            matchIndex = searchIndex;
            templateIndex++;
          } else {
            searchIndex++;
            templateIndex++;
          }
        } else if (starIndex !== -1) {
          templateIndex = starIndex + 1;
          matchIndex++;
          searchIndex = matchIndex;
        } else {
          return false;
        }
      }
      while (templateIndex < template.length && template[templateIndex] === "*") {
        templateIndex++;
      }
      return templateIndex === template.length;
    }
    function disable() {
      const namespaces = [
        ...createDebug.names,
        ...createDebug.skips.map((namespace) => "-" + namespace)
      ].join(",");
      createDebug.enable("");
      return namespaces;
    }
    function enabled(name) {
      for (const skip of createDebug.skips) {
        if (matchesTemplate(name, skip)) {
          return false;
        }
      }
      for (const ns of createDebug.names) {
        if (matchesTemplate(name, ns)) {
          return true;
        }
      }
      return false;
    }
    function coerce(val) {
      if (val instanceof Error) {
        return val.stack || val.message;
      }
      return val;
    }
    function destroy() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }
    createDebug.enable(createDebug.load());
    return createDebug;
  }
  common = setup;
  return common;
}
var hasRequiredBrowser;
function requireBrowser() {
  if (hasRequiredBrowser) return browser.exports;
  hasRequiredBrowser = 1;
  (function(module2, exports$1) {
    exports$1.formatArgs = formatArgs;
    exports$1.save = save;
    exports$1.load = load;
    exports$1.useColors = useColors;
    exports$1.storage = localstorage();
    exports$1.destroy = /* @__PURE__ */ (() => {
      let warned = false;
      return () => {
        if (!warned) {
          warned = true;
          console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
        }
      };
    })();
    exports$1.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function useColors() {
      if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
        return true;
      }
      if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
        return false;
      }
      let m;
      return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator !== "undefined" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function formatArgs(args) {
      args[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + args[0] + (this.useColors ? "%c " : " ") + "+" + module2.exports.humanize(this.diff);
      if (!this.useColors) {
        return;
      }
      const c = "color: " + this.color;
      args.splice(1, 0, c, "color: inherit");
      let index = 0;
      let lastC = 0;
      args[0].replace(/%[a-zA-Z%]/g, (match2) => {
        if (match2 === "%%") {
          return;
        }
        index++;
        if (match2 === "%c") {
          lastC = index;
        }
      });
      args.splice(lastC, 0, c);
    }
    exports$1.log = console.debug || console.log || (() => {
    });
    function save(namespaces) {
      try {
        if (namespaces) {
          exports$1.storage.setItem("debug", namespaces);
        } else {
          exports$1.storage.removeItem("debug");
        }
      } catch (error) {
      }
    }
    function load() {
      let r;
      try {
        r = exports$1.storage.getItem("debug") || exports$1.storage.getItem("DEBUG");
      } catch (error) {
      }
      if (!r && typeof process !== "undefined" && "env" in process) {
        r = process.env.DEBUG;
      }
      return r;
    }
    function localstorage() {
      try {
        return localStorage;
      } catch (error) {
      }
    }
    module2.exports = requireCommon()(exports$1);
    const { formatters } = module2.exports;
    formatters.j = function(v) {
      try {
        return JSON.stringify(v);
      } catch (error) {
        return "[UnexpectedJSONParseError]: " + error.message;
      }
    };
  })(browser, browser.exports);
  return browser.exports;
}
var node = { exports: {} };
var hasFlag;
var hasRequiredHasFlag;
function requireHasFlag() {
  if (hasRequiredHasFlag) return hasFlag;
  hasRequiredHasFlag = 1;
  hasFlag = (flag, argv = process.argv) => {
    const prefix = flag.startsWith("-") ? "" : flag.length === 1 ? "-" : "--";
    const position = argv.indexOf(prefix + flag);
    const terminatorPosition = argv.indexOf("--");
    return position !== -1 && (terminatorPosition === -1 || position < terminatorPosition);
  };
  return hasFlag;
}
var supportsColor_1;
var hasRequiredSupportsColor;
function requireSupportsColor() {
  if (hasRequiredSupportsColor) return supportsColor_1;
  hasRequiredSupportsColor = 1;
  const os$1 = os;
  const tty = require$$1;
  const hasFlag2 = requireHasFlag();
  const { env } = process;
  let forceColor;
  if (hasFlag2("no-color") || hasFlag2("no-colors") || hasFlag2("color=false") || hasFlag2("color=never")) {
    forceColor = 0;
  } else if (hasFlag2("color") || hasFlag2("colors") || hasFlag2("color=true") || hasFlag2("color=always")) {
    forceColor = 1;
  }
  if ("FORCE_COLOR" in env) {
    if (env.FORCE_COLOR === "true") {
      forceColor = 1;
    } else if (env.FORCE_COLOR === "false") {
      forceColor = 0;
    } else {
      forceColor = env.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(env.FORCE_COLOR, 10), 3);
    }
  }
  function translateLevel(level) {
    if (level === 0) {
      return false;
    }
    return {
      level,
      hasBasic: true,
      has256: level >= 2,
      has16m: level >= 3
    };
  }
  function supportsColor(haveStream, streamIsTTY) {
    if (forceColor === 0) {
      return 0;
    }
    if (hasFlag2("color=16m") || hasFlag2("color=full") || hasFlag2("color=truecolor")) {
      return 3;
    }
    if (hasFlag2("color=256")) {
      return 2;
    }
    if (haveStream && !streamIsTTY && forceColor === void 0) {
      return 0;
    }
    const min = forceColor || 0;
    if (env.TERM === "dumb") {
      return min;
    }
    if (process.platform === "win32") {
      const osRelease = os$1.release().split(".");
      if (Number(osRelease[0]) >= 10 && Number(osRelease[2]) >= 10586) {
        return Number(osRelease[2]) >= 14931 ? 3 : 2;
      }
      return 1;
    }
    if ("CI" in env) {
      if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((sign) => sign in env) || env.CI_NAME === "codeship") {
        return 1;
      }
      return min;
    }
    if ("TEAMCITY_VERSION" in env) {
      return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(env.TEAMCITY_VERSION) ? 1 : 0;
    }
    if (env.COLORTERM === "truecolor") {
      return 3;
    }
    if ("TERM_PROGRAM" in env) {
      const version = parseInt((env.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
      switch (env.TERM_PROGRAM) {
        case "iTerm.app":
          return version >= 3 ? 3 : 2;
        case "Apple_Terminal":
          return 2;
      }
    }
    if (/-256(color)?$/i.test(env.TERM)) {
      return 2;
    }
    if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(env.TERM)) {
      return 1;
    }
    if ("COLORTERM" in env) {
      return 1;
    }
    return min;
  }
  function getSupportLevel(stream2) {
    const level = supportsColor(stream2, stream2 && stream2.isTTY);
    return translateLevel(level);
  }
  supportsColor_1 = {
    supportsColor: getSupportLevel,
    stdout: translateLevel(supportsColor(true, tty.isatty(1))),
    stderr: translateLevel(supportsColor(true, tty.isatty(2)))
  };
  return supportsColor_1;
}
var hasRequiredNode;
function requireNode() {
  if (hasRequiredNode) return node.exports;
  hasRequiredNode = 1;
  (function(module2, exports$1) {
    const tty = require$$1;
    const util$1 = util;
    exports$1.init = init;
    exports$1.log = log;
    exports$1.formatArgs = formatArgs;
    exports$1.save = save;
    exports$1.load = load;
    exports$1.useColors = useColors;
    exports$1.destroy = util$1.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    );
    exports$1.colors = [6, 2, 3, 4, 5, 1];
    try {
      const supportsColor = requireSupportsColor();
      if (supportsColor && (supportsColor.stderr || supportsColor).level >= 2) {
        exports$1.colors = [
          20,
          21,
          26,
          27,
          32,
          33,
          38,
          39,
          40,
          41,
          42,
          43,
          44,
          45,
          56,
          57,
          62,
          63,
          68,
          69,
          74,
          75,
          76,
          77,
          78,
          79,
          80,
          81,
          92,
          93,
          98,
          99,
          112,
          113,
          128,
          129,
          134,
          135,
          148,
          149,
          160,
          161,
          162,
          163,
          164,
          165,
          166,
          167,
          168,
          169,
          170,
          171,
          172,
          173,
          178,
          179,
          184,
          185,
          196,
          197,
          198,
          199,
          200,
          201,
          202,
          203,
          204,
          205,
          206,
          207,
          208,
          209,
          214,
          215,
          220,
          221
        ];
      }
    } catch (error) {
    }
    exports$1.inspectOpts = Object.keys(process.env).filter((key) => {
      return /^debug_/i.test(key);
    }).reduce((obj, key) => {
      const prop = key.substring(6).toLowerCase().replace(/_([a-z])/g, (_, k) => {
        return k.toUpperCase();
      });
      let val = process.env[key];
      if (/^(yes|on|true|enabled)$/i.test(val)) {
        val = true;
      } else if (/^(no|off|false|disabled)$/i.test(val)) {
        val = false;
      } else if (val === "null") {
        val = null;
      } else {
        val = Number(val);
      }
      obj[prop] = val;
      return obj;
    }, {});
    function useColors() {
      return "colors" in exports$1.inspectOpts ? Boolean(exports$1.inspectOpts.colors) : tty.isatty(process.stderr.fd);
    }
    function formatArgs(args) {
      const { namespace: name, useColors: useColors2 } = this;
      if (useColors2) {
        const c = this.color;
        const colorCode = "\x1B[3" + (c < 8 ? c : "8;5;" + c);
        const prefix = `  ${colorCode};1m${name} \x1B[0m`;
        args[0] = prefix + args[0].split("\n").join("\n" + prefix);
        args.push(colorCode + "m+" + module2.exports.humanize(this.diff) + "\x1B[0m");
      } else {
        args[0] = getDate() + name + " " + args[0];
      }
    }
    function getDate() {
      if (exports$1.inspectOpts.hideDate) {
        return "";
      }
      return (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function log(...args) {
      return process.stderr.write(util$1.formatWithOptions(exports$1.inspectOpts, ...args) + "\n");
    }
    function save(namespaces) {
      if (namespaces) {
        process.env.DEBUG = namespaces;
      } else {
        delete process.env.DEBUG;
      }
    }
    function load() {
      return process.env.DEBUG;
    }
    function init(debug) {
      debug.inspectOpts = {};
      const keys = Object.keys(exports$1.inspectOpts);
      for (let i = 0; i < keys.length; i++) {
        debug.inspectOpts[keys[i]] = exports$1.inspectOpts[keys[i]];
      }
    }
    module2.exports = requireCommon()(exports$1);
    const { formatters } = module2.exports;
    formatters.o = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util$1.inspect(v, this.inspectOpts).split("\n").map((str) => str.trim()).join(" ");
    };
    formatters.O = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util$1.inspect(v, this.inspectOpts);
    };
  })(node, node.exports);
  return node.exports;
}
var hasRequiredSrc;
function requireSrc() {
  if (hasRequiredSrc) return src.exports;
  hasRequiredSrc = 1;
  if (typeof process === "undefined" || process.type === "renderer" || process.browser === true || process.__nwjs) {
    src.exports = requireBrowser();
  } else {
    src.exports = requireNode();
  }
  return src.exports;
}
var debug_1;
var hasRequiredDebug;
function requireDebug() {
  if (hasRequiredDebug) return debug_1;
  hasRequiredDebug = 1;
  var debug;
  debug_1 = function() {
    if (!debug) {
      try {
        debug = requireSrc()("follow-redirects");
      } catch (error) {
      }
      if (typeof debug !== "function") {
        debug = function() {
        };
      }
    }
    debug.apply(null, arguments);
  };
  return debug_1;
}
var hasRequiredFollowRedirects;
function requireFollowRedirects() {
  if (hasRequiredFollowRedirects) return followRedirects$1.exports;
  hasRequiredFollowRedirects = 1;
  var url = require$$0;
  var URL2 = url.URL;
  var http$1 = http;
  var https$1 = https;
  var Writable = stream.Writable;
  var assert = require$$4;
  var debug = requireDebug();
  (function detectUnsupportedEnvironment() {
    var looksLikeNode = typeof process !== "undefined";
    var looksLikeBrowser = typeof window !== "undefined" && typeof document !== "undefined";
    var looksLikeV8 = isFunction2(Error.captureStackTrace);
    if (!looksLikeNode && (looksLikeBrowser || !looksLikeV8)) {
      console.warn("The follow-redirects package should be excluded from browser builds.");
    }
  })();
  var useNativeURL = false;
  try {
    assert(new URL2(""));
  } catch (error) {
    useNativeURL = error.code === "ERR_INVALID_URL";
  }
  var preservedUrlFields = [
    "auth",
    "host",
    "hostname",
    "href",
    "path",
    "pathname",
    "port",
    "protocol",
    "query",
    "search",
    "hash"
  ];
  var events2 = ["abort", "aborted", "connect", "error", "socket", "timeout"];
  var eventHandlers = /* @__PURE__ */ Object.create(null);
  events2.forEach(function(event) {
    eventHandlers[event] = function(arg1, arg2, arg3) {
      this._redirectable.emit(event, arg1, arg2, arg3);
    };
  });
  var InvalidUrlError = createErrorType(
    "ERR_INVALID_URL",
    "Invalid URL",
    TypeError
  );
  var RedirectionError = createErrorType(
    "ERR_FR_REDIRECTION_FAILURE",
    "Redirected request failed"
  );
  var TooManyRedirectsError = createErrorType(
    "ERR_FR_TOO_MANY_REDIRECTS",
    "Maximum number of redirects exceeded",
    RedirectionError
  );
  var MaxBodyLengthExceededError = createErrorType(
    "ERR_FR_MAX_BODY_LENGTH_EXCEEDED",
    "Request body larger than maxBodyLength limit"
  );
  var WriteAfterEndError = createErrorType(
    "ERR_STREAM_WRITE_AFTER_END",
    "write after end"
  );
  var destroy = Writable.prototype.destroy || noop2;
  function RedirectableRequest(options, responseCallback) {
    Writable.call(this);
    this._sanitizeOptions(options);
    this._options = options;
    this._ended = false;
    this._ending = false;
    this._redirectCount = 0;
    this._redirects = [];
    this._requestBodyLength = 0;
    this._requestBodyBuffers = [];
    if (responseCallback) {
      this.on("response", responseCallback);
    }
    var self2 = this;
    this._onNativeResponse = function(response) {
      try {
        self2._processResponse(response);
      } catch (cause) {
        self2.emit("error", cause instanceof RedirectionError ? cause : new RedirectionError({ cause }));
      }
    };
    this._performRequest();
  }
  RedirectableRequest.prototype = Object.create(Writable.prototype);
  RedirectableRequest.prototype.abort = function() {
    destroyRequest(this._currentRequest);
    this._currentRequest.abort();
    this.emit("abort");
  };
  RedirectableRequest.prototype.destroy = function(error) {
    destroyRequest(this._currentRequest, error);
    destroy.call(this, error);
    return this;
  };
  RedirectableRequest.prototype.write = function(data, encoding, callback) {
    if (this._ending) {
      throw new WriteAfterEndError();
    }
    if (!isString2(data) && !isBuffer2(data)) {
      throw new TypeError("data should be a string, Buffer or Uint8Array");
    }
    if (isFunction2(encoding)) {
      callback = encoding;
      encoding = null;
    }
    if (data.length === 0) {
      if (callback) {
        callback();
      }
      return;
    }
    if (this._requestBodyLength + data.length <= this._options.maxBodyLength) {
      this._requestBodyLength += data.length;
      this._requestBodyBuffers.push({ data, encoding });
      this._currentRequest.write(data, encoding, callback);
    } else {
      this.emit("error", new MaxBodyLengthExceededError());
      this.abort();
    }
  };
  RedirectableRequest.prototype.end = function(data, encoding, callback) {
    if (isFunction2(data)) {
      callback = data;
      data = encoding = null;
    } else if (isFunction2(encoding)) {
      callback = encoding;
      encoding = null;
    }
    if (!data) {
      this._ended = this._ending = true;
      this._currentRequest.end(null, null, callback);
    } else {
      var self2 = this;
      var currentRequest = this._currentRequest;
      this.write(data, encoding, function() {
        self2._ended = true;
        currentRequest.end(null, null, callback);
      });
      this._ending = true;
    }
  };
  RedirectableRequest.prototype.setHeader = function(name, value) {
    this._options.headers[name] = value;
    this._currentRequest.setHeader(name, value);
  };
  RedirectableRequest.prototype.removeHeader = function(name) {
    delete this._options.headers[name];
    this._currentRequest.removeHeader(name);
  };
  RedirectableRequest.prototype.setTimeout = function(msecs, callback) {
    var self2 = this;
    function destroyOnTimeout(socket) {
      socket.setTimeout(msecs);
      socket.removeListener("timeout", socket.destroy);
      socket.addListener("timeout", socket.destroy);
    }
    function startTimer(socket) {
      if (self2._timeout) {
        clearTimeout(self2._timeout);
      }
      self2._timeout = setTimeout(function() {
        self2.emit("timeout");
        clearTimer();
      }, msecs);
      destroyOnTimeout(socket);
    }
    function clearTimer() {
      if (self2._timeout) {
        clearTimeout(self2._timeout);
        self2._timeout = null;
      }
      self2.removeListener("abort", clearTimer);
      self2.removeListener("error", clearTimer);
      self2.removeListener("response", clearTimer);
      self2.removeListener("close", clearTimer);
      if (callback) {
        self2.removeListener("timeout", callback);
      }
      if (!self2.socket) {
        self2._currentRequest.removeListener("socket", startTimer);
      }
    }
    if (callback) {
      this.on("timeout", callback);
    }
    if (this.socket) {
      startTimer(this.socket);
    } else {
      this._currentRequest.once("socket", startTimer);
    }
    this.on("socket", destroyOnTimeout);
    this.on("abort", clearTimer);
    this.on("error", clearTimer);
    this.on("response", clearTimer);
    this.on("close", clearTimer);
    return this;
  };
  [
    "flushHeaders",
    "getHeader",
    "setNoDelay",
    "setSocketKeepAlive"
  ].forEach(function(method) {
    RedirectableRequest.prototype[method] = function(a, b) {
      return this._currentRequest[method](a, b);
    };
  });
  ["aborted", "connection", "socket"].forEach(function(property) {
    Object.defineProperty(RedirectableRequest.prototype, property, {
      get: function() {
        return this._currentRequest[property];
      }
    });
  });
  RedirectableRequest.prototype._sanitizeOptions = function(options) {
    if (!options.headers) {
      options.headers = {};
    }
    if (options.host) {
      if (!options.hostname) {
        options.hostname = options.host;
      }
      delete options.host;
    }
    if (!options.pathname && options.path) {
      var searchPos = options.path.indexOf("?");
      if (searchPos < 0) {
        options.pathname = options.path;
      } else {
        options.pathname = options.path.substring(0, searchPos);
        options.search = options.path.substring(searchPos);
      }
    }
  };
  RedirectableRequest.prototype._performRequest = function() {
    var protocol = this._options.protocol;
    var nativeProtocol = this._options.nativeProtocols[protocol];
    if (!nativeProtocol) {
      throw new TypeError("Unsupported protocol " + protocol);
    }
    if (this._options.agents) {
      var scheme = protocol.slice(0, -1);
      this._options.agent = this._options.agents[scheme];
    }
    var request = this._currentRequest = nativeProtocol.request(this._options, this._onNativeResponse);
    request._redirectable = this;
    for (var event of events2) {
      request.on(event, eventHandlers[event]);
    }
    this._currentUrl = /^\//.test(this._options.path) ? url.format(this._options) : (
      // When making a request to a proxy, […]
      // a client MUST send the target URI in absolute-form […].
      this._options.path
    );
    if (this._isRedirect) {
      var i = 0;
      var self2 = this;
      var buffers = this._requestBodyBuffers;
      (function writeNext(error) {
        if (request === self2._currentRequest) {
          if (error) {
            self2.emit("error", error);
          } else if (i < buffers.length) {
            var buffer = buffers[i++];
            if (!request.finished) {
              request.write(buffer.data, buffer.encoding, writeNext);
            }
          } else if (self2._ended) {
            request.end();
          }
        }
      })();
    }
  };
  RedirectableRequest.prototype._processResponse = function(response) {
    var statusCode = response.statusCode;
    if (this._options.trackRedirects) {
      this._redirects.push({
        url: this._currentUrl,
        headers: response.headers,
        statusCode
      });
    }
    var location = response.headers.location;
    if (!location || this._options.followRedirects === false || statusCode < 300 || statusCode >= 400) {
      response.responseUrl = this._currentUrl;
      response.redirects = this._redirects;
      this.emit("response", response);
      this._requestBodyBuffers = [];
      return;
    }
    destroyRequest(this._currentRequest);
    response.destroy();
    if (++this._redirectCount > this._options.maxRedirects) {
      throw new TooManyRedirectsError();
    }
    var requestHeaders;
    var beforeRedirect = this._options.beforeRedirect;
    if (beforeRedirect) {
      requestHeaders = Object.assign({
        // The Host header was set by nativeProtocol.request
        Host: response.req.getHeader("host")
      }, this._options.headers);
    }
    var method = this._options.method;
    if ((statusCode === 301 || statusCode === 302) && this._options.method === "POST" || // RFC7231§6.4.4: The 303 (See Other) status code indicates that
    // the server is redirecting the user agent to a different resource […]
    // A user agent can perform a retrieval request targeting that URI
    // (a GET or HEAD request if using HTTP) […]
    statusCode === 303 && !/^(?:GET|HEAD)$/.test(this._options.method)) {
      this._options.method = "GET";
      this._requestBodyBuffers = [];
      removeMatchingHeaders(/^content-/i, this._options.headers);
    }
    var currentHostHeader = removeMatchingHeaders(/^host$/i, this._options.headers);
    var currentUrlParts = parseUrl(this._currentUrl);
    var currentHost = currentHostHeader || currentUrlParts.host;
    var currentUrl = /^\w+:/.test(location) ? this._currentUrl : url.format(Object.assign(currentUrlParts, { host: currentHost }));
    var redirectUrl = resolveUrl(location, currentUrl);
    debug("redirecting to", redirectUrl.href);
    this._isRedirect = true;
    spreadUrlObject(redirectUrl, this._options);
    if (redirectUrl.protocol !== currentUrlParts.protocol && redirectUrl.protocol !== "https:" || redirectUrl.host !== currentHost && !isSubdomain(redirectUrl.host, currentHost)) {
      removeMatchingHeaders(/^(?:(?:proxy-)?authorization|cookie)$/i, this._options.headers);
    }
    if (isFunction2(beforeRedirect)) {
      var responseDetails = {
        headers: response.headers,
        statusCode
      };
      var requestDetails = {
        url: currentUrl,
        method,
        headers: requestHeaders
      };
      beforeRedirect(this._options, responseDetails, requestDetails);
      this._sanitizeOptions(this._options);
    }
    this._performRequest();
  };
  function wrap(protocols) {
    var exports$1 = {
      maxRedirects: 21,
      maxBodyLength: 10 * 1024 * 1024
    };
    var nativeProtocols = {};
    Object.keys(protocols).forEach(function(scheme) {
      var protocol = scheme + ":";
      var nativeProtocol = nativeProtocols[protocol] = protocols[scheme];
      var wrappedProtocol = exports$1[scheme] = Object.create(nativeProtocol);
      function request(input, options, callback) {
        if (isURL(input)) {
          input = spreadUrlObject(input);
        } else if (isString2(input)) {
          input = spreadUrlObject(parseUrl(input));
        } else {
          callback = options;
          options = validateUrl(input);
          input = { protocol };
        }
        if (isFunction2(options)) {
          callback = options;
          options = null;
        }
        options = Object.assign({
          maxRedirects: exports$1.maxRedirects,
          maxBodyLength: exports$1.maxBodyLength
        }, input, options);
        options.nativeProtocols = nativeProtocols;
        if (!isString2(options.host) && !isString2(options.hostname)) {
          options.hostname = "::1";
        }
        assert.equal(options.protocol, protocol, "protocol mismatch");
        debug("options", options);
        return new RedirectableRequest(options, callback);
      }
      function get(input, options, callback) {
        var wrappedRequest = wrappedProtocol.request(input, options, callback);
        wrappedRequest.end();
        return wrappedRequest;
      }
      Object.defineProperties(wrappedProtocol, {
        request: { value: request, configurable: true, enumerable: true, writable: true },
        get: { value: get, configurable: true, enumerable: true, writable: true }
      });
    });
    return exports$1;
  }
  function noop2() {
  }
  function parseUrl(input) {
    var parsed;
    if (useNativeURL) {
      parsed = new URL2(input);
    } else {
      parsed = validateUrl(url.parse(input));
      if (!isString2(parsed.protocol)) {
        throw new InvalidUrlError({ input });
      }
    }
    return parsed;
  }
  function resolveUrl(relative, base) {
    return useNativeURL ? new URL2(relative, base) : parseUrl(url.resolve(base, relative));
  }
  function validateUrl(input) {
    if (/^\[/.test(input.hostname) && !/^\[[:0-9a-f]+\]$/i.test(input.hostname)) {
      throw new InvalidUrlError({ input: input.href || input });
    }
    if (/^\[/.test(input.host) && !/^\[[:0-9a-f]+\](:\d+)?$/i.test(input.host)) {
      throw new InvalidUrlError({ input: input.href || input });
    }
    return input;
  }
  function spreadUrlObject(urlObject, target) {
    var spread2 = target || {};
    for (var key of preservedUrlFields) {
      spread2[key] = urlObject[key];
    }
    if (spread2.hostname.startsWith("[")) {
      spread2.hostname = spread2.hostname.slice(1, -1);
    }
    if (spread2.port !== "") {
      spread2.port = Number(spread2.port);
    }
    spread2.path = spread2.search ? spread2.pathname + spread2.search : spread2.pathname;
    return spread2;
  }
  function removeMatchingHeaders(regex, headers) {
    var lastValue;
    for (var header in headers) {
      if (regex.test(header)) {
        lastValue = headers[header];
        delete headers[header];
      }
    }
    return lastValue === null || typeof lastValue === "undefined" ? void 0 : String(lastValue).trim();
  }
  function createErrorType(code, message, baseClass) {
    function CustomError(properties) {
      if (isFunction2(Error.captureStackTrace)) {
        Error.captureStackTrace(this, this.constructor);
      }
      Object.assign(this, properties || {});
      this.code = code;
      this.message = this.cause ? message + ": " + this.cause.message : message;
    }
    CustomError.prototype = new (baseClass || Error)();
    Object.defineProperties(CustomError.prototype, {
      constructor: {
        value: CustomError,
        enumerable: false
      },
      name: {
        value: "Error [" + code + "]",
        enumerable: false
      }
    });
    return CustomError;
  }
  function destroyRequest(request, error) {
    for (var event of events2) {
      request.removeListener(event, eventHandlers[event]);
    }
    request.on("error", noop2);
    request.destroy(error);
  }
  function isSubdomain(subdomain, domain) {
    assert(isString2(subdomain) && isString2(domain));
    var dot = subdomain.length - domain.length - 1;
    return dot > 0 && subdomain[dot] === "." && subdomain.endsWith(domain);
  }
  function isString2(value) {
    return typeof value === "string" || value instanceof String;
  }
  function isFunction2(value) {
    return typeof value === "function";
  }
  function isBuffer2(value) {
    return typeof value === "object" && "length" in value;
  }
  function isURL(value) {
    return URL2 && value instanceof URL2;
  }
  followRedirects$1.exports = wrap({ http: http$1, https: https$1 });
  followRedirects$1.exports.wrap = wrap;
  return followRedirects$1.exports;
}
var followRedirectsExports = requireFollowRedirects();
const followRedirects = /* @__PURE__ */ getDefaultExportFromCjs(followRedirectsExports);
const VERSION$1 = "1.13.6";
function parseProtocol(url) {
  const match2 = /^([-+\w]{1,25})(:?\/\/|:)/.exec(url);
  return match2 && match2[1] || "";
}
const DATA_URL_PATTERN = /^(?:([^;]+);)?(?:[^;]+;)?(base64|),([\s\S]*)$/;
function fromDataURI(uri, asBlob, options) {
  const _Blob = options && options.Blob || platform.classes.Blob;
  const protocol = parseProtocol(uri);
  if (asBlob === void 0 && _Blob) {
    asBlob = true;
  }
  if (protocol === "data") {
    uri = protocol.length ? uri.slice(protocol.length + 1) : uri;
    const match2 = DATA_URL_PATTERN.exec(uri);
    if (!match2) {
      throw new AxiosError$1("Invalid URL", AxiosError$1.ERR_INVALID_URL);
    }
    const mime = match2[1];
    const isBase64 = match2[2];
    const body = match2[3];
    const buffer = Buffer.from(decodeURIComponent(body), isBase64 ? "base64" : "utf8");
    if (asBlob) {
      if (!_Blob) {
        throw new AxiosError$1("Blob is not supported", AxiosError$1.ERR_NOT_SUPPORT);
      }
      return new _Blob([buffer], { type: mime });
    }
    return buffer;
  }
  throw new AxiosError$1("Unsupported protocol " + protocol, AxiosError$1.ERR_NOT_SUPPORT);
}
const kInternals = Symbol("internals");
class AxiosTransformStream extends stream.Transform {
  constructor(options) {
    options = utils$1.toFlatObject(
      options,
      {
        maxRate: 0,
        chunkSize: 64 * 1024,
        minChunkSize: 100,
        timeWindow: 500,
        ticksRate: 2,
        samplesCount: 15
      },
      null,
      (prop, source) => {
        return !utils$1.isUndefined(source[prop]);
      }
    );
    super({
      readableHighWaterMark: options.chunkSize
    });
    const internals = this[kInternals] = {
      timeWindow: options.timeWindow,
      chunkSize: options.chunkSize,
      maxRate: options.maxRate,
      minChunkSize: options.minChunkSize,
      bytesSeen: 0,
      isCaptured: false,
      notifiedBytesLoaded: 0,
      ts: Date.now(),
      bytes: 0,
      onReadCallback: null
    };
    this.on("newListener", (event) => {
      if (event === "progress") {
        if (!internals.isCaptured) {
          internals.isCaptured = true;
        }
      }
    });
  }
  _read(size) {
    const internals = this[kInternals];
    if (internals.onReadCallback) {
      internals.onReadCallback();
    }
    return super._read(size);
  }
  _transform(chunk, encoding, callback) {
    const internals = this[kInternals];
    const maxRate = internals.maxRate;
    const readableHighWaterMark = this.readableHighWaterMark;
    const timeWindow = internals.timeWindow;
    const divider = 1e3 / timeWindow;
    const bytesThreshold = maxRate / divider;
    const minChunkSize = internals.minChunkSize !== false ? Math.max(internals.minChunkSize, bytesThreshold * 0.01) : 0;
    const pushChunk = (_chunk, _callback) => {
      const bytes = Buffer.byteLength(_chunk);
      internals.bytesSeen += bytes;
      internals.bytes += bytes;
      internals.isCaptured && this.emit("progress", internals.bytesSeen);
      if (this.push(_chunk)) {
        process.nextTick(_callback);
      } else {
        internals.onReadCallback = () => {
          internals.onReadCallback = null;
          process.nextTick(_callback);
        };
      }
    };
    const transformChunk = (_chunk, _callback) => {
      const chunkSize = Buffer.byteLength(_chunk);
      let chunkRemainder = null;
      let maxChunkSize = readableHighWaterMark;
      let bytesLeft;
      let passed = 0;
      if (maxRate) {
        const now = Date.now();
        if (!internals.ts || (passed = now - internals.ts) >= timeWindow) {
          internals.ts = now;
          bytesLeft = bytesThreshold - internals.bytes;
          internals.bytes = bytesLeft < 0 ? -bytesLeft : 0;
          passed = 0;
        }
        bytesLeft = bytesThreshold - internals.bytes;
      }
      if (maxRate) {
        if (bytesLeft <= 0) {
          return setTimeout(() => {
            _callback(null, _chunk);
          }, timeWindow - passed);
        }
        if (bytesLeft < maxChunkSize) {
          maxChunkSize = bytesLeft;
        }
      }
      if (maxChunkSize && chunkSize > maxChunkSize && chunkSize - maxChunkSize > minChunkSize) {
        chunkRemainder = _chunk.subarray(maxChunkSize);
        _chunk = _chunk.subarray(0, maxChunkSize);
      }
      pushChunk(
        _chunk,
        chunkRemainder ? () => {
          process.nextTick(_callback, null, chunkRemainder);
        } : _callback
      );
    };
    transformChunk(chunk, function transformNextChunk(err, _chunk) {
      if (err) {
        return callback(err);
      }
      if (_chunk) {
        transformChunk(_chunk, transformNextChunk);
      } else {
        callback(null);
      }
    });
  }
}
const { asyncIterator } = Symbol;
const readBlob = async function* (blob) {
  if (blob.stream) {
    yield* blob.stream();
  } else if (blob.arrayBuffer) {
    yield await blob.arrayBuffer();
  } else if (blob[asyncIterator]) {
    yield* blob[asyncIterator]();
  } else {
    yield blob;
  }
};
const BOUNDARY_ALPHABET = platform.ALPHABET.ALPHA_DIGIT + "-_";
const textEncoder = typeof TextEncoder === "function" ? new TextEncoder() : new util.TextEncoder();
const CRLF = "\r\n";
const CRLF_BYTES = textEncoder.encode(CRLF);
const CRLF_BYTES_COUNT = 2;
class FormDataPart {
  constructor(name, value) {
    const { escapeName } = this.constructor;
    const isStringValue = utils$1.isString(value);
    let headers = `Content-Disposition: form-data; name="${escapeName(name)}"${!isStringValue && value.name ? `; filename="${escapeName(value.name)}"` : ""}${CRLF}`;
    if (isStringValue) {
      value = textEncoder.encode(String(value).replace(/\r?\n|\r\n?/g, CRLF));
    } else {
      headers += `Content-Type: ${value.type || "application/octet-stream"}${CRLF}`;
    }
    this.headers = textEncoder.encode(headers + CRLF);
    this.contentLength = isStringValue ? value.byteLength : value.size;
    this.size = this.headers.byteLength + this.contentLength + CRLF_BYTES_COUNT;
    this.name = name;
    this.value = value;
  }
  async *encode() {
    yield this.headers;
    const { value } = this;
    if (utils$1.isTypedArray(value)) {
      yield value;
    } else {
      yield* readBlob(value);
    }
    yield CRLF_BYTES;
  }
  static escapeName(name) {
    return String(name).replace(
      /[\r\n"]/g,
      (match2) => ({
        "\r": "%0D",
        "\n": "%0A",
        '"': "%22"
      })[match2]
    );
  }
}
const formDataToStream = (form, headersHandler, options) => {
  const {
    tag = "form-data-boundary",
    size = 25,
    boundary = tag + "-" + platform.generateString(size, BOUNDARY_ALPHABET)
  } = options || {};
  if (!utils$1.isFormData(form)) {
    throw TypeError("FormData instance required");
  }
  if (boundary.length < 1 || boundary.length > 70) {
    throw Error("boundary must be 10-70 characters long");
  }
  const boundaryBytes = textEncoder.encode("--" + boundary + CRLF);
  const footerBytes = textEncoder.encode("--" + boundary + "--" + CRLF);
  let contentLength = footerBytes.byteLength;
  const parts = Array.from(form.entries()).map(([name, value]) => {
    const part = new FormDataPart(name, value);
    contentLength += part.size;
    return part;
  });
  contentLength += boundaryBytes.byteLength * parts.length;
  contentLength = utils$1.toFiniteNumber(contentLength);
  const computedHeaders = {
    "Content-Type": `multipart/form-data; boundary=${boundary}`
  };
  if (Number.isFinite(contentLength)) {
    computedHeaders["Content-Length"] = contentLength;
  }
  headersHandler && headersHandler(computedHeaders);
  return stream.Readable.from(
    (async function* () {
      for (const part of parts) {
        yield boundaryBytes;
        yield* part.encode();
      }
      yield footerBytes;
    })()
  );
};
class ZlibHeaderTransformStream extends stream.Transform {
  __transform(chunk, encoding, callback) {
    this.push(chunk);
    callback();
  }
  _transform(chunk, encoding, callback) {
    if (chunk.length !== 0) {
      this._transform = this.__transform;
      if (chunk[0] !== 120) {
        const header = Buffer.alloc(2);
        header[0] = 120;
        header[1] = 156;
        this.push(header, encoding);
      }
    }
    this.__transform(chunk, encoding, callback);
  }
}
const callbackify = (fn, reducer) => {
  return utils$1.isAsyncFn(fn) ? function(...args) {
    const cb = args.pop();
    fn.apply(this, args).then((value) => {
      try {
        reducer ? cb(null, ...reducer(value)) : cb(null, value);
      } catch (err) {
        cb(err);
      }
    }, cb);
  } : fn;
};
function speedometer(samplesCount, min) {
  samplesCount = samplesCount || 10;
  const bytes = new Array(samplesCount);
  const timestamps = new Array(samplesCount);
  let head = 0;
  let tail = 0;
  let firstSampleTS;
  min = min !== void 0 ? min : 1e3;
  return function push(chunkLength) {
    const now = Date.now();
    const startedAt = timestamps[tail];
    if (!firstSampleTS) {
      firstSampleTS = now;
    }
    bytes[head] = chunkLength;
    timestamps[head] = now;
    let i = tail;
    let bytesCount = 0;
    while (i !== head) {
      bytesCount += bytes[i++];
      i = i % samplesCount;
    }
    head = (head + 1) % samplesCount;
    if (head === tail) {
      tail = (tail + 1) % samplesCount;
    }
    if (now - firstSampleTS < min) {
      return;
    }
    const passed = startedAt && now - startedAt;
    return passed ? Math.round(bytesCount * 1e3 / passed) : void 0;
  };
}
function throttle(fn, freq) {
  let timestamp = 0;
  let threshold = 1e3 / freq;
  let lastArgs;
  let timer;
  const invoke = (args, now = Date.now()) => {
    timestamp = now;
    lastArgs = null;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    fn(...args);
  };
  const throttled = (...args) => {
    const now = Date.now();
    const passed = now - timestamp;
    if (passed >= threshold) {
      invoke(args, now);
    } else {
      lastArgs = args;
      if (!timer) {
        timer = setTimeout(() => {
          timer = null;
          invoke(lastArgs);
        }, threshold - passed);
      }
    }
  };
  const flush = () => lastArgs && invoke(lastArgs);
  return [throttled, flush];
}
const progressEventReducer = (listener, isDownloadStream, freq = 3) => {
  let bytesNotified = 0;
  const _speedometer = speedometer(50, 250);
  return throttle((e) => {
    const loaded = e.loaded;
    const total = e.lengthComputable ? e.total : void 0;
    const progressBytes = loaded - bytesNotified;
    const rate = _speedometer(progressBytes);
    const inRange = loaded <= total;
    bytesNotified = loaded;
    const data = {
      loaded,
      total,
      progress: total ? loaded / total : void 0,
      bytes: progressBytes,
      rate: rate ? rate : void 0,
      estimated: rate && total && inRange ? (total - loaded) / rate : void 0,
      event: e,
      lengthComputable: total != null,
      [isDownloadStream ? "download" : "upload"]: true
    };
    listener(data);
  }, freq);
};
const progressEventDecorator = (total, throttled) => {
  const lengthComputable = total != null;
  return [
    (loaded) => throttled[0]({
      lengthComputable,
      total,
      loaded
    }),
    throttled[1]
  ];
};
const asyncDecorator = (fn) => (...args) => utils$1.asap(() => fn(...args));
function estimateDataURLDecodedBytes(url) {
  if (!url || typeof url !== "string") return 0;
  if (!url.startsWith("data:")) return 0;
  const comma = url.indexOf(",");
  if (comma < 0) return 0;
  const meta = url.slice(5, comma);
  const body = url.slice(comma + 1);
  const isBase64 = /;base64/i.test(meta);
  if (isBase64) {
    let effectiveLen = body.length;
    const len = body.length;
    for (let i = 0; i < len; i++) {
      if (body.charCodeAt(i) === 37 && i + 2 < len) {
        const a = body.charCodeAt(i + 1);
        const b = body.charCodeAt(i + 2);
        const isHex = (a >= 48 && a <= 57 || a >= 65 && a <= 70 || a >= 97 && a <= 102) && (b >= 48 && b <= 57 || b >= 65 && b <= 70 || b >= 97 && b <= 102);
        if (isHex) {
          effectiveLen -= 2;
          i += 2;
        }
      }
    }
    let pad = 0;
    let idx = len - 1;
    const tailIsPct3D = (j) => j >= 2 && body.charCodeAt(j - 2) === 37 && // '%'
    body.charCodeAt(j - 1) === 51 && // '3'
    (body.charCodeAt(j) === 68 || body.charCodeAt(j) === 100);
    if (idx >= 0) {
      if (body.charCodeAt(idx) === 61) {
        pad++;
        idx--;
      } else if (tailIsPct3D(idx)) {
        pad++;
        idx -= 3;
      }
    }
    if (pad === 1 && idx >= 0) {
      if (body.charCodeAt(idx) === 61) {
        pad++;
      } else if (tailIsPct3D(idx)) {
        pad++;
      }
    }
    const groups = Math.floor(effectiveLen / 4);
    const bytes = groups * 3 - (pad || 0);
    return bytes > 0 ? bytes : 0;
  }
  return Buffer.byteLength(body, "utf8");
}
const zlibOptions = {
  flush: zlib.constants.Z_SYNC_FLUSH,
  finishFlush: zlib.constants.Z_SYNC_FLUSH
};
const brotliOptions = {
  flush: zlib.constants.BROTLI_OPERATION_FLUSH,
  finishFlush: zlib.constants.BROTLI_OPERATION_FLUSH
};
const isBrotliSupported = utils$1.isFunction(zlib.createBrotliDecompress);
const { http: httpFollow, https: httpsFollow } = followRedirects;
const isHttps = /https:?/;
const supportedProtocols = platform.protocols.map((protocol) => {
  return protocol + ":";
});
const flushOnFinish = (stream2, [throttled, flush]) => {
  stream2.on("end", flush).on("error", flush);
  return throttled;
};
class Http2Sessions {
  constructor() {
    this.sessions = /* @__PURE__ */ Object.create(null);
  }
  getSession(authority, options) {
    options = Object.assign(
      {
        sessionTimeout: 1e3
      },
      options
    );
    let authoritySessions = this.sessions[authority];
    if (authoritySessions) {
      let len = authoritySessions.length;
      for (let i = 0; i < len; i++) {
        const [sessionHandle, sessionOptions] = authoritySessions[i];
        if (!sessionHandle.destroyed && !sessionHandle.closed && util.isDeepStrictEqual(sessionOptions, options)) {
          return sessionHandle;
        }
      }
    }
    const session = http2.connect(authority, options);
    let removed;
    const removeSession = () => {
      if (removed) {
        return;
      }
      removed = true;
      let entries = authoritySessions, len = entries.length, i = len;
      while (i--) {
        if (entries[i][0] === session) {
          if (len === 1) {
            delete this.sessions[authority];
          } else {
            entries.splice(i, 1);
          }
          return;
        }
      }
    };
    const originalRequestFn = session.request;
    const { sessionTimeout } = options;
    if (sessionTimeout != null) {
      let timer;
      let streamsCount = 0;
      session.request = function() {
        const stream2 = originalRequestFn.apply(this, arguments);
        streamsCount++;
        if (timer) {
          clearTimeout(timer);
          timer = null;
        }
        stream2.once("close", () => {
          if (!--streamsCount) {
            timer = setTimeout(() => {
              timer = null;
              removeSession();
            }, sessionTimeout);
          }
        });
        return stream2;
      };
    }
    session.once("close", removeSession);
    let entry = [session, options];
    authoritySessions ? authoritySessions.push(entry) : authoritySessions = this.sessions[authority] = [entry];
    return session;
  }
}
const http2Sessions = new Http2Sessions();
function dispatchBeforeRedirect(options, responseDetails) {
  if (options.beforeRedirects.proxy) {
    options.beforeRedirects.proxy(options);
  }
  if (options.beforeRedirects.config) {
    options.beforeRedirects.config(options, responseDetails);
  }
}
function setProxy(options, configProxy, location) {
  let proxy = configProxy;
  if (!proxy && proxy !== false) {
    const proxyUrl = proxyFromEnv.getProxyForUrl(location);
    if (proxyUrl) {
      proxy = new URL(proxyUrl);
    }
  }
  if (proxy) {
    if (proxy.username) {
      proxy.auth = (proxy.username || "") + ":" + (proxy.password || "");
    }
    if (proxy.auth) {
      const validProxyAuth = Boolean(proxy.auth.username || proxy.auth.password);
      if (validProxyAuth) {
        proxy.auth = (proxy.auth.username || "") + ":" + (proxy.auth.password || "");
      } else if (typeof proxy.auth === "object") {
        throw new AxiosError$1("Invalid proxy authorization", AxiosError$1.ERR_BAD_OPTION, { proxy });
      }
      const base64 = Buffer.from(proxy.auth, "utf8").toString("base64");
      options.headers["Proxy-Authorization"] = "Basic " + base64;
    }
    options.headers.host = options.hostname + (options.port ? ":" + options.port : "");
    const proxyHost = proxy.hostname || proxy.host;
    options.hostname = proxyHost;
    options.host = proxyHost;
    options.port = proxy.port;
    options.path = location;
    if (proxy.protocol) {
      options.protocol = proxy.protocol.includes(":") ? proxy.protocol : `${proxy.protocol}:`;
    }
  }
  options.beforeRedirects.proxy = function beforeRedirect(redirectOptions) {
    setProxy(redirectOptions, configProxy, redirectOptions.href);
  };
}
const isHttpAdapterSupported = typeof process !== "undefined" && utils$1.kindOf(process) === "process";
const wrapAsync = (asyncExecutor) => {
  return new Promise((resolve, reject) => {
    let onDone;
    let isDone;
    const done = (value, isRejected) => {
      if (isDone) return;
      isDone = true;
      onDone && onDone(value, isRejected);
    };
    const _resolve = (value) => {
      done(value);
      resolve(value);
    };
    const _reject = (reason) => {
      done(reason, true);
      reject(reason);
    };
    asyncExecutor(_resolve, _reject, (onDoneHandler) => onDone = onDoneHandler).catch(_reject);
  });
};
const resolveFamily = ({ address, family }) => {
  if (!utils$1.isString(address)) {
    throw TypeError("address must be a string");
  }
  return {
    address,
    family: family || (address.indexOf(".") < 0 ? 6 : 4)
  };
};
const buildAddressEntry = (address, family) => resolveFamily(utils$1.isObject(address) ? address : { address, family });
const http2Transport = {
  request(options, cb) {
    const authority = options.protocol + "//" + options.hostname + ":" + (options.port || (options.protocol === "https:" ? 443 : 80));
    const { http2Options, headers } = options;
    const session = http2Sessions.getSession(authority, http2Options);
    const { HTTP2_HEADER_SCHEME, HTTP2_HEADER_METHOD, HTTP2_HEADER_PATH, HTTP2_HEADER_STATUS } = http2.constants;
    const http2Headers = {
      [HTTP2_HEADER_SCHEME]: options.protocol.replace(":", ""),
      [HTTP2_HEADER_METHOD]: options.method,
      [HTTP2_HEADER_PATH]: options.path
    };
    utils$1.forEach(headers, (header, name) => {
      name.charAt(0) !== ":" && (http2Headers[name] = header);
    });
    const req = session.request(http2Headers);
    req.once("response", (responseHeaders) => {
      const response = req;
      responseHeaders = Object.assign({}, responseHeaders);
      const status = responseHeaders[HTTP2_HEADER_STATUS];
      delete responseHeaders[HTTP2_HEADER_STATUS];
      response.headers = responseHeaders;
      response.statusCode = +status;
      cb(response);
    });
    return req;
  }
};
const httpAdapter = isHttpAdapterSupported && function httpAdapter2(config) {
  return wrapAsync(async function dispatchHttpRequest(resolve, reject, onDone) {
    let { data, lookup, family, httpVersion = 1, http2Options } = config;
    const { responseType, responseEncoding } = config;
    const method = config.method.toUpperCase();
    let isDone;
    let rejected = false;
    let req;
    httpVersion = +httpVersion;
    if (Number.isNaN(httpVersion)) {
      throw TypeError(`Invalid protocol version: '${config.httpVersion}' is not a number`);
    }
    if (httpVersion !== 1 && httpVersion !== 2) {
      throw TypeError(`Unsupported protocol version '${httpVersion}'`);
    }
    const isHttp2 = httpVersion === 2;
    if (lookup) {
      const _lookup = callbackify(lookup, (value) => utils$1.isArray(value) ? value : [value]);
      lookup = (hostname, opt, cb) => {
        _lookup(hostname, opt, (err, arg0, arg1) => {
          if (err) {
            return cb(err);
          }
          const addresses = utils$1.isArray(arg0) ? arg0.map((addr) => buildAddressEntry(addr)) : [buildAddressEntry(arg0, arg1)];
          opt.all ? cb(err, addresses) : cb(err, addresses[0].address, addresses[0].family);
        });
      };
    }
    const abortEmitter = new events.EventEmitter();
    function abort(reason) {
      try {
        abortEmitter.emit(
          "abort",
          !reason || reason.type ? new CanceledError$1(null, config, req) : reason
        );
      } catch (err) {
        console.warn("emit error", err);
      }
    }
    abortEmitter.once("abort", reject);
    const onFinished = () => {
      if (config.cancelToken) {
        config.cancelToken.unsubscribe(abort);
      }
      if (config.signal) {
        config.signal.removeEventListener("abort", abort);
      }
      abortEmitter.removeAllListeners();
    };
    if (config.cancelToken || config.signal) {
      config.cancelToken && config.cancelToken.subscribe(abort);
      if (config.signal) {
        config.signal.aborted ? abort() : config.signal.addEventListener("abort", abort);
      }
    }
    onDone((response, isRejected) => {
      isDone = true;
      if (isRejected) {
        rejected = true;
        onFinished();
        return;
      }
      const { data: data2 } = response;
      if (data2 instanceof stream.Readable || data2 instanceof stream.Duplex) {
        const offListeners = stream.finished(data2, () => {
          offListeners();
          onFinished();
        });
      } else {
        onFinished();
      }
    });
    const fullPath = buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls);
    const parsed = new URL(fullPath, platform.hasBrowserEnv ? platform.origin : void 0);
    const protocol = parsed.protocol || supportedProtocols[0];
    if (protocol === "data:") {
      if (config.maxContentLength > -1) {
        const dataUrl = String(config.url || fullPath || "");
        const estimated = estimateDataURLDecodedBytes(dataUrl);
        if (estimated > config.maxContentLength) {
          return reject(
            new AxiosError$1(
              "maxContentLength size of " + config.maxContentLength + " exceeded",
              AxiosError$1.ERR_BAD_RESPONSE,
              config
            )
          );
        }
      }
      let convertedData;
      if (method !== "GET") {
        return settle(resolve, reject, {
          status: 405,
          statusText: "method not allowed",
          headers: {},
          config
        });
      }
      try {
        convertedData = fromDataURI(config.url, responseType === "blob", {
          Blob: config.env && config.env.Blob
        });
      } catch (err) {
        throw AxiosError$1.from(err, AxiosError$1.ERR_BAD_REQUEST, config);
      }
      if (responseType === "text") {
        convertedData = convertedData.toString(responseEncoding);
        if (!responseEncoding || responseEncoding === "utf8") {
          convertedData = utils$1.stripBOM(convertedData);
        }
      } else if (responseType === "stream") {
        convertedData = stream.Readable.from(convertedData);
      }
      return settle(resolve, reject, {
        data: convertedData,
        status: 200,
        statusText: "OK",
        headers: new AxiosHeaders$1(),
        config
      });
    }
    if (supportedProtocols.indexOf(protocol) === -1) {
      return reject(
        new AxiosError$1("Unsupported protocol " + protocol, AxiosError$1.ERR_BAD_REQUEST, config)
      );
    }
    const headers = AxiosHeaders$1.from(config.headers).normalize();
    headers.set("User-Agent", "axios/" + VERSION$1, false);
    const { onUploadProgress, onDownloadProgress } = config;
    const maxRate = config.maxRate;
    let maxUploadRate = void 0;
    let maxDownloadRate = void 0;
    if (utils$1.isSpecCompliantForm(data)) {
      const userBoundary = headers.getContentType(/boundary=([-_\w\d]{10,70})/i);
      data = formDataToStream(
        data,
        (formHeaders) => {
          headers.set(formHeaders);
        },
        {
          tag: `axios-${VERSION$1}-boundary`,
          boundary: userBoundary && userBoundary[1] || void 0
        }
      );
    } else if (utils$1.isFormData(data) && utils$1.isFunction(data.getHeaders)) {
      headers.set(data.getHeaders());
      if (!headers.hasContentLength()) {
        try {
          const knownLength = await util.promisify(data.getLength).call(data);
          Number.isFinite(knownLength) && knownLength >= 0 && headers.setContentLength(knownLength);
        } catch (e) {
        }
      }
    } else if (utils$1.isBlob(data) || utils$1.isFile(data)) {
      data.size && headers.setContentType(data.type || "application/octet-stream");
      headers.setContentLength(data.size || 0);
      data = stream.Readable.from(readBlob(data));
    } else if (data && !utils$1.isStream(data)) {
      if (Buffer.isBuffer(data)) ;
      else if (utils$1.isArrayBuffer(data)) {
        data = Buffer.from(new Uint8Array(data));
      } else if (utils$1.isString(data)) {
        data = Buffer.from(data, "utf-8");
      } else {
        return reject(
          new AxiosError$1(
            "Data after transformation must be a string, an ArrayBuffer, a Buffer, or a Stream",
            AxiosError$1.ERR_BAD_REQUEST,
            config
          )
        );
      }
      headers.setContentLength(data.length, false);
      if (config.maxBodyLength > -1 && data.length > config.maxBodyLength) {
        return reject(
          new AxiosError$1(
            "Request body larger than maxBodyLength limit",
            AxiosError$1.ERR_BAD_REQUEST,
            config
          )
        );
      }
    }
    const contentLength = utils$1.toFiniteNumber(headers.getContentLength());
    if (utils$1.isArray(maxRate)) {
      maxUploadRate = maxRate[0];
      maxDownloadRate = maxRate[1];
    } else {
      maxUploadRate = maxDownloadRate = maxRate;
    }
    if (data && (onUploadProgress || maxUploadRate)) {
      if (!utils$1.isStream(data)) {
        data = stream.Readable.from(data, { objectMode: false });
      }
      data = stream.pipeline(
        [
          data,
          new AxiosTransformStream({
            maxRate: utils$1.toFiniteNumber(maxUploadRate)
          })
        ],
        utils$1.noop
      );
      onUploadProgress && data.on(
        "progress",
        flushOnFinish(
          data,
          progressEventDecorator(
            contentLength,
            progressEventReducer(asyncDecorator(onUploadProgress), false, 3)
          )
        )
      );
    }
    let auth = void 0;
    if (config.auth) {
      const username = config.auth.username || "";
      const password = config.auth.password || "";
      auth = username + ":" + password;
    }
    if (!auth && parsed.username) {
      const urlUsername = parsed.username;
      const urlPassword = parsed.password;
      auth = urlUsername + ":" + urlPassword;
    }
    auth && headers.delete("authorization");
    let path2;
    try {
      path2 = buildURL(
        parsed.pathname + parsed.search,
        config.params,
        config.paramsSerializer
      ).replace(/^\?/, "");
    } catch (err) {
      const customErr = new Error(err.message);
      customErr.config = config;
      customErr.url = config.url;
      customErr.exists = true;
      return reject(customErr);
    }
    headers.set(
      "Accept-Encoding",
      "gzip, compress, deflate" + (isBrotliSupported ? ", br" : ""),
      false
    );
    const options = {
      path: path2,
      method,
      headers: headers.toJSON(),
      agents: { http: config.httpAgent, https: config.httpsAgent },
      auth,
      protocol,
      family,
      beforeRedirect: dispatchBeforeRedirect,
      beforeRedirects: {},
      http2Options
    };
    !utils$1.isUndefined(lookup) && (options.lookup = lookup);
    if (config.socketPath) {
      options.socketPath = config.socketPath;
    } else {
      options.hostname = parsed.hostname.startsWith("[") ? parsed.hostname.slice(1, -1) : parsed.hostname;
      options.port = parsed.port;
      setProxy(
        options,
        config.proxy,
        protocol + "//" + parsed.hostname + (parsed.port ? ":" + parsed.port : "") + options.path
      );
    }
    let transport;
    const isHttpsRequest = isHttps.test(options.protocol);
    options.agent = isHttpsRequest ? config.httpsAgent : config.httpAgent;
    if (isHttp2) {
      transport = http2Transport;
    } else {
      if (config.transport) {
        transport = config.transport;
      } else if (config.maxRedirects === 0) {
        transport = isHttpsRequest ? https : http;
      } else {
        if (config.maxRedirects) {
          options.maxRedirects = config.maxRedirects;
        }
        if (config.beforeRedirect) {
          options.beforeRedirects.config = config.beforeRedirect;
        }
        transport = isHttpsRequest ? httpsFollow : httpFollow;
      }
    }
    if (config.maxBodyLength > -1) {
      options.maxBodyLength = config.maxBodyLength;
    } else {
      options.maxBodyLength = Infinity;
    }
    if (config.insecureHTTPParser) {
      options.insecureHTTPParser = config.insecureHTTPParser;
    }
    req = transport.request(options, function handleResponse(res) {
      if (req.destroyed) return;
      const streams = [res];
      const responseLength = utils$1.toFiniteNumber(res.headers["content-length"]);
      if (onDownloadProgress || maxDownloadRate) {
        const transformStream = new AxiosTransformStream({
          maxRate: utils$1.toFiniteNumber(maxDownloadRate)
        });
        onDownloadProgress && transformStream.on(
          "progress",
          flushOnFinish(
            transformStream,
            progressEventDecorator(
              responseLength,
              progressEventReducer(asyncDecorator(onDownloadProgress), true, 3)
            )
          )
        );
        streams.push(transformStream);
      }
      let responseStream = res;
      const lastRequest = res.req || req;
      if (config.decompress !== false && res.headers["content-encoding"]) {
        if (method === "HEAD" || res.statusCode === 204) {
          delete res.headers["content-encoding"];
        }
        switch ((res.headers["content-encoding"] || "").toLowerCase()) {
          /*eslint default-case:0*/
          case "gzip":
          case "x-gzip":
          case "compress":
          case "x-compress":
            streams.push(zlib.createUnzip(zlibOptions));
            delete res.headers["content-encoding"];
            break;
          case "deflate":
            streams.push(new ZlibHeaderTransformStream());
            streams.push(zlib.createUnzip(zlibOptions));
            delete res.headers["content-encoding"];
            break;
          case "br":
            if (isBrotliSupported) {
              streams.push(zlib.createBrotliDecompress(brotliOptions));
              delete res.headers["content-encoding"];
            }
        }
      }
      responseStream = streams.length > 1 ? stream.pipeline(streams, utils$1.noop) : streams[0];
      const response = {
        status: res.statusCode,
        statusText: res.statusMessage,
        headers: new AxiosHeaders$1(res.headers),
        config,
        request: lastRequest
      };
      if (responseType === "stream") {
        response.data = responseStream;
        settle(resolve, reject, response);
      } else {
        const responseBuffer = [];
        let totalResponseBytes = 0;
        responseStream.on("data", function handleStreamData(chunk) {
          responseBuffer.push(chunk);
          totalResponseBytes += chunk.length;
          if (config.maxContentLength > -1 && totalResponseBytes > config.maxContentLength) {
            rejected = true;
            responseStream.destroy();
            abort(
              new AxiosError$1(
                "maxContentLength size of " + config.maxContentLength + " exceeded",
                AxiosError$1.ERR_BAD_RESPONSE,
                config,
                lastRequest
              )
            );
          }
        });
        responseStream.on("aborted", function handlerStreamAborted() {
          if (rejected) {
            return;
          }
          const err = new AxiosError$1(
            "stream has been aborted",
            AxiosError$1.ERR_BAD_RESPONSE,
            config,
            lastRequest
          );
          responseStream.destroy(err);
          reject(err);
        });
        responseStream.on("error", function handleStreamError(err) {
          if (req.destroyed) return;
          reject(AxiosError$1.from(err, null, config, lastRequest));
        });
        responseStream.on("end", function handleStreamEnd() {
          try {
            let responseData = responseBuffer.length === 1 ? responseBuffer[0] : Buffer.concat(responseBuffer);
            if (responseType !== "arraybuffer") {
              responseData = responseData.toString(responseEncoding);
              if (!responseEncoding || responseEncoding === "utf8") {
                responseData = utils$1.stripBOM(responseData);
              }
            }
            response.data = responseData;
          } catch (err) {
            return reject(AxiosError$1.from(err, null, config, response.request, response));
          }
          settle(resolve, reject, response);
        });
      }
      abortEmitter.once("abort", (err) => {
        if (!responseStream.destroyed) {
          responseStream.emit("error", err);
          responseStream.destroy();
        }
      });
    });
    abortEmitter.once("abort", (err) => {
      if (req.close) {
        req.close();
      } else {
        req.destroy(err);
      }
    });
    req.on("error", function handleRequestError(err) {
      reject(AxiosError$1.from(err, null, config, req));
    });
    req.on("socket", function handleRequestSocket(socket) {
      socket.setKeepAlive(true, 1e3 * 60);
    });
    if (config.timeout) {
      const timeout = parseInt(config.timeout, 10);
      if (Number.isNaN(timeout)) {
        abort(
          new AxiosError$1(
            "error trying to parse `config.timeout` to int",
            AxiosError$1.ERR_BAD_OPTION_VALUE,
            config,
            req
          )
        );
        return;
      }
      req.setTimeout(timeout, function handleRequestTimeout() {
        if (isDone) return;
        let timeoutErrorMessage = config.timeout ? "timeout of " + config.timeout + "ms exceeded" : "timeout exceeded";
        const transitional2 = config.transitional || transitionalDefaults;
        if (config.timeoutErrorMessage) {
          timeoutErrorMessage = config.timeoutErrorMessage;
        }
        abort(
          new AxiosError$1(
            timeoutErrorMessage,
            transitional2.clarifyTimeoutError ? AxiosError$1.ETIMEDOUT : AxiosError$1.ECONNABORTED,
            config,
            req
          )
        );
      });
    } else {
      req.setTimeout(0);
    }
    if (utils$1.isStream(data)) {
      let ended = false;
      let errored = false;
      data.on("end", () => {
        ended = true;
      });
      data.once("error", (err) => {
        errored = true;
        req.destroy(err);
      });
      data.on("close", () => {
        if (!ended && !errored) {
          abort(new CanceledError$1("Request stream has been aborted", config, req));
        }
      });
      data.pipe(req);
    } else {
      data && req.write(data);
      req.end();
    }
  });
};
const isURLSameOrigin = platform.hasStandardBrowserEnv ? /* @__PURE__ */ ((origin2, isMSIE) => (url) => {
  url = new URL(url, platform.origin);
  return origin2.protocol === url.protocol && origin2.host === url.host && (isMSIE || origin2.port === url.port);
})(
  new URL(platform.origin),
  platform.navigator && /(msie|trident)/i.test(platform.navigator.userAgent)
) : () => true;
const cookies = platform.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(name, value, expires, path2, domain, secure, sameSite) {
      if (typeof document === "undefined") return;
      const cookie = [`${name}=${encodeURIComponent(value)}`];
      if (utils$1.isNumber(expires)) {
        cookie.push(`expires=${new Date(expires).toUTCString()}`);
      }
      if (utils$1.isString(path2)) {
        cookie.push(`path=${path2}`);
      }
      if (utils$1.isString(domain)) {
        cookie.push(`domain=${domain}`);
      }
      if (secure === true) {
        cookie.push("secure");
      }
      if (utils$1.isString(sameSite)) {
        cookie.push(`SameSite=${sameSite}`);
      }
      document.cookie = cookie.join("; ");
    },
    read(name) {
      if (typeof document === "undefined") return null;
      const match2 = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
      return match2 ? decodeURIComponent(match2[1]) : null;
    },
    remove(name) {
      this.write(name, "", Date.now() - 864e5, "/");
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    remove() {
    }
  }
);
const headersToObject = (thing) => thing instanceof AxiosHeaders$1 ? { ...thing } : thing;
function mergeConfig$1(config1, config2) {
  config2 = config2 || {};
  const config = {};
  function getMergedValue(target, source, prop, caseless) {
    if (utils$1.isPlainObject(target) && utils$1.isPlainObject(source)) {
      return utils$1.merge.call({ caseless }, target, source);
    } else if (utils$1.isPlainObject(source)) {
      return utils$1.merge({}, source);
    } else if (utils$1.isArray(source)) {
      return source.slice();
    }
    return source;
  }
  function mergeDeepProperties(a, b, prop, caseless) {
    if (!utils$1.isUndefined(b)) {
      return getMergedValue(a, b, prop, caseless);
    } else if (!utils$1.isUndefined(a)) {
      return getMergedValue(void 0, a, prop, caseless);
    }
  }
  function valueFromConfig2(a, b) {
    if (!utils$1.isUndefined(b)) {
      return getMergedValue(void 0, b);
    }
  }
  function defaultToConfig2(a, b) {
    if (!utils$1.isUndefined(b)) {
      return getMergedValue(void 0, b);
    } else if (!utils$1.isUndefined(a)) {
      return getMergedValue(void 0, a);
    }
  }
  function mergeDirectKeys(a, b, prop) {
    if (prop in config2) {
      return getMergedValue(a, b);
    } else if (prop in config1) {
      return getMergedValue(void 0, a);
    }
  }
  const mergeMap = {
    url: valueFromConfig2,
    method: valueFromConfig2,
    data: valueFromConfig2,
    baseURL: defaultToConfig2,
    transformRequest: defaultToConfig2,
    transformResponse: defaultToConfig2,
    paramsSerializer: defaultToConfig2,
    timeout: defaultToConfig2,
    timeoutMessage: defaultToConfig2,
    withCredentials: defaultToConfig2,
    withXSRFToken: defaultToConfig2,
    adapter: defaultToConfig2,
    responseType: defaultToConfig2,
    xsrfCookieName: defaultToConfig2,
    xsrfHeaderName: defaultToConfig2,
    onUploadProgress: defaultToConfig2,
    onDownloadProgress: defaultToConfig2,
    decompress: defaultToConfig2,
    maxContentLength: defaultToConfig2,
    maxBodyLength: defaultToConfig2,
    beforeRedirect: defaultToConfig2,
    transport: defaultToConfig2,
    httpAgent: defaultToConfig2,
    httpsAgent: defaultToConfig2,
    cancelToken: defaultToConfig2,
    socketPath: defaultToConfig2,
    responseEncoding: defaultToConfig2,
    validateStatus: mergeDirectKeys,
    headers: (a, b, prop) => mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true)
  };
  utils$1.forEach(Object.keys({ ...config1, ...config2 }), function computeConfigValue(prop) {
    if (prop === "__proto__" || prop === "constructor" || prop === "prototype") return;
    const merge2 = utils$1.hasOwnProp(mergeMap, prop) ? mergeMap[prop] : mergeDeepProperties;
    const configValue = merge2(config1[prop], config2[prop], prop);
    utils$1.isUndefined(configValue) && merge2 !== mergeDirectKeys || (config[prop] = configValue);
  });
  return config;
}
const resolveConfig = (config) => {
  const newConfig = mergeConfig$1({}, config);
  let { data, withXSRFToken, xsrfHeaderName, xsrfCookieName, headers, auth } = newConfig;
  newConfig.headers = headers = AxiosHeaders$1.from(headers);
  newConfig.url = buildURL(
    buildFullPath(newConfig.baseURL, newConfig.url, newConfig.allowAbsoluteUrls),
    config.params,
    config.paramsSerializer
  );
  if (auth) {
    headers.set(
      "Authorization",
      "Basic " + btoa(
        (auth.username || "") + ":" + (auth.password ? unescape(encodeURIComponent(auth.password)) : "")
      )
    );
  }
  if (utils$1.isFormData(data)) {
    if (platform.hasStandardBrowserEnv || platform.hasStandardBrowserWebWorkerEnv) {
      headers.setContentType(void 0);
    } else if (utils$1.isFunction(data.getHeaders)) {
      const formHeaders = data.getHeaders();
      const allowedHeaders = ["content-type", "content-length"];
      Object.entries(formHeaders).forEach(([key, val]) => {
        if (allowedHeaders.includes(key.toLowerCase())) {
          headers.set(key, val);
        }
      });
    }
  }
  if (platform.hasStandardBrowserEnv) {
    withXSRFToken && utils$1.isFunction(withXSRFToken) && (withXSRFToken = withXSRFToken(newConfig));
    if (withXSRFToken || withXSRFToken !== false && isURLSameOrigin(newConfig.url)) {
      const xsrfValue = xsrfHeaderName && xsrfCookieName && cookies.read(xsrfCookieName);
      if (xsrfValue) {
        headers.set(xsrfHeaderName, xsrfValue);
      }
    }
  }
  return newConfig;
};
const isXHRAdapterSupported = typeof XMLHttpRequest !== "undefined";
const xhrAdapter = isXHRAdapterSupported && function(config) {
  return new Promise(function dispatchXhrRequest(resolve, reject) {
    const _config = resolveConfig(config);
    let requestData = _config.data;
    const requestHeaders = AxiosHeaders$1.from(_config.headers).normalize();
    let { responseType, onUploadProgress, onDownloadProgress } = _config;
    let onCanceled;
    let uploadThrottled, downloadThrottled;
    let flushUpload, flushDownload;
    function done() {
      flushUpload && flushUpload();
      flushDownload && flushDownload();
      _config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
      _config.signal && _config.signal.removeEventListener("abort", onCanceled);
    }
    let request = new XMLHttpRequest();
    request.open(_config.method.toUpperCase(), _config.url, true);
    request.timeout = _config.timeout;
    function onloadend() {
      if (!request) {
        return;
      }
      const responseHeaders = AxiosHeaders$1.from(
        "getAllResponseHeaders" in request && request.getAllResponseHeaders()
      );
      const responseData = !responseType || responseType === "text" || responseType === "json" ? request.responseText : request.response;
      const response = {
        data: responseData,
        status: request.status,
        statusText: request.statusText,
        headers: responseHeaders,
        config,
        request
      };
      settle(
        function _resolve(value) {
          resolve(value);
          done();
        },
        function _reject(err) {
          reject(err);
          done();
        },
        response
      );
      request = null;
    }
    if ("onloadend" in request) {
      request.onloadend = onloadend;
    } else {
      request.onreadystatechange = function handleLoad() {
        if (!request || request.readyState !== 4) {
          return;
        }
        if (request.status === 0 && !(request.responseURL && request.responseURL.indexOf("file:") === 0)) {
          return;
        }
        setTimeout(onloadend);
      };
    }
    request.onabort = function handleAbort() {
      if (!request) {
        return;
      }
      reject(new AxiosError$1("Request aborted", AxiosError$1.ECONNABORTED, config, request));
      request = null;
    };
    request.onerror = function handleError(event) {
      const msg = event && event.message ? event.message : "Network Error";
      const err = new AxiosError$1(msg, AxiosError$1.ERR_NETWORK, config, request);
      err.event = event || null;
      reject(err);
      request = null;
    };
    request.ontimeout = function handleTimeout() {
      let timeoutErrorMessage = _config.timeout ? "timeout of " + _config.timeout + "ms exceeded" : "timeout exceeded";
      const transitional2 = _config.transitional || transitionalDefaults;
      if (_config.timeoutErrorMessage) {
        timeoutErrorMessage = _config.timeoutErrorMessage;
      }
      reject(
        new AxiosError$1(
          timeoutErrorMessage,
          transitional2.clarifyTimeoutError ? AxiosError$1.ETIMEDOUT : AxiosError$1.ECONNABORTED,
          config,
          request
        )
      );
      request = null;
    };
    requestData === void 0 && requestHeaders.setContentType(null);
    if ("setRequestHeader" in request) {
      utils$1.forEach(requestHeaders.toJSON(), function setRequestHeader(val, key) {
        request.setRequestHeader(key, val);
      });
    }
    if (!utils$1.isUndefined(_config.withCredentials)) {
      request.withCredentials = !!_config.withCredentials;
    }
    if (responseType && responseType !== "json") {
      request.responseType = _config.responseType;
    }
    if (onDownloadProgress) {
      [downloadThrottled, flushDownload] = progressEventReducer(onDownloadProgress, true);
      request.addEventListener("progress", downloadThrottled);
    }
    if (onUploadProgress && request.upload) {
      [uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
      request.upload.addEventListener("progress", uploadThrottled);
      request.upload.addEventListener("loadend", flushUpload);
    }
    if (_config.cancelToken || _config.signal) {
      onCanceled = (cancel) => {
        if (!request) {
          return;
        }
        reject(!cancel || cancel.type ? new CanceledError$1(null, config, request) : cancel);
        request.abort();
        request = null;
      };
      _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
      if (_config.signal) {
        _config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
      }
    }
    const protocol = parseProtocol(_config.url);
    if (protocol && platform.protocols.indexOf(protocol) === -1) {
      reject(
        new AxiosError$1(
          "Unsupported protocol " + protocol + ":",
          AxiosError$1.ERR_BAD_REQUEST,
          config
        )
      );
      return;
    }
    request.send(requestData || null);
  });
};
const composeSignals = (signals, timeout) => {
  const { length } = signals = signals ? signals.filter(Boolean) : [];
  if (timeout || length) {
    let controller = new AbortController();
    let aborted;
    const onabort = function(reason) {
      if (!aborted) {
        aborted = true;
        unsubscribe();
        const err = reason instanceof Error ? reason : this.reason;
        controller.abort(
          err instanceof AxiosError$1 ? err : new CanceledError$1(err instanceof Error ? err.message : err)
        );
      }
    };
    let timer = timeout && setTimeout(() => {
      timer = null;
      onabort(new AxiosError$1(`timeout of ${timeout}ms exceeded`, AxiosError$1.ETIMEDOUT));
    }, timeout);
    const unsubscribe = () => {
      if (signals) {
        timer && clearTimeout(timer);
        timer = null;
        signals.forEach((signal2) => {
          signal2.unsubscribe ? signal2.unsubscribe(onabort) : signal2.removeEventListener("abort", onabort);
        });
        signals = null;
      }
    };
    signals.forEach((signal2) => signal2.addEventListener("abort", onabort));
    const { signal } = controller;
    signal.unsubscribe = () => utils$1.asap(unsubscribe);
    return signal;
  }
};
const streamChunk = function* (chunk, chunkSize) {
  let len = chunk.byteLength;
  if (len < chunkSize) {
    yield chunk;
    return;
  }
  let pos = 0;
  let end;
  while (pos < len) {
    end = pos + chunkSize;
    yield chunk.slice(pos, end);
    pos = end;
  }
};
const readBytes = async function* (iterable, chunkSize) {
  for await (const chunk of readStream(iterable)) {
    yield* streamChunk(chunk, chunkSize);
  }
};
const readStream = async function* (stream2) {
  if (stream2[Symbol.asyncIterator]) {
    yield* stream2;
    return;
  }
  const reader = stream2.getReader();
  try {
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      yield value;
    }
  } finally {
    await reader.cancel();
  }
};
const trackStream = (stream2, chunkSize, onProgress, onFinish) => {
  const iterator2 = readBytes(stream2, chunkSize);
  let bytes = 0;
  let done;
  let _onFinish = (e) => {
    if (!done) {
      done = true;
      onFinish && onFinish(e);
    }
  };
  return new ReadableStream(
    {
      async pull(controller) {
        try {
          const { done: done2, value } = await iterator2.next();
          if (done2) {
            _onFinish();
            controller.close();
            return;
          }
          let len = value.byteLength;
          if (onProgress) {
            let loadedBytes = bytes += len;
            onProgress(loadedBytes);
          }
          controller.enqueue(new Uint8Array(value));
        } catch (err) {
          _onFinish(err);
          throw err;
        }
      },
      cancel(reason) {
        _onFinish(reason);
        return iterator2.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
};
const DEFAULT_CHUNK_SIZE = 64 * 1024;
const { isFunction } = utils$1;
const globalFetchAPI = (({ Request, Response }) => ({
  Request,
  Response
}))(utils$1.global);
const { ReadableStream: ReadableStream$1, TextEncoder: TextEncoder$1 } = utils$1.global;
const test = (fn, ...args) => {
  try {
    return !!fn(...args);
  } catch (e) {
    return false;
  }
};
const factory = (env) => {
  env = utils$1.merge.call(
    {
      skipUndefined: true
    },
    globalFetchAPI,
    env
  );
  const { fetch: envFetch, Request, Response } = env;
  const isFetchSupported = envFetch ? isFunction(envFetch) : typeof fetch === "function";
  const isRequestSupported = isFunction(Request);
  const isResponseSupported = isFunction(Response);
  if (!isFetchSupported) {
    return false;
  }
  const isReadableStreamSupported = isFetchSupported && isFunction(ReadableStream$1);
  const encodeText = isFetchSupported && (typeof TextEncoder$1 === "function" ? /* @__PURE__ */ ((encoder) => (str) => encoder.encode(str))(new TextEncoder$1()) : async (str) => new Uint8Array(await new Request(str).arrayBuffer()));
  const supportsRequestStream = isRequestSupported && isReadableStreamSupported && test(() => {
    let duplexAccessed = false;
    const hasContentType = new Request(platform.origin, {
      body: new ReadableStream$1(),
      method: "POST",
      get duplex() {
        duplexAccessed = true;
        return "half";
      }
    }).headers.has("Content-Type");
    return duplexAccessed && !hasContentType;
  });
  const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(() => utils$1.isReadableStream(new Response("").body));
  const resolvers = {
    stream: supportsResponseStream && ((res) => res.body)
  };
  isFetchSupported && (() => {
    ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((type) => {
      !resolvers[type] && (resolvers[type] = (res, config) => {
        let method = res && res[type];
        if (method) {
          return method.call(res);
        }
        throw new AxiosError$1(
          `Response type '${type}' is not supported`,
          AxiosError$1.ERR_NOT_SUPPORT,
          config
        );
      });
    });
  })();
  const getBodyLength = async (body) => {
    if (body == null) {
      return 0;
    }
    if (utils$1.isBlob(body)) {
      return body.size;
    }
    if (utils$1.isSpecCompliantForm(body)) {
      const _request = new Request(platform.origin, {
        method: "POST",
        body
      });
      return (await _request.arrayBuffer()).byteLength;
    }
    if (utils$1.isArrayBufferView(body) || utils$1.isArrayBuffer(body)) {
      return body.byteLength;
    }
    if (utils$1.isURLSearchParams(body)) {
      body = body + "";
    }
    if (utils$1.isString(body)) {
      return (await encodeText(body)).byteLength;
    }
  };
  const resolveBodyLength = async (headers, body) => {
    const length = utils$1.toFiniteNumber(headers.getContentLength());
    return length == null ? getBodyLength(body) : length;
  };
  return async (config) => {
    let {
      url,
      method,
      data,
      signal,
      cancelToken,
      timeout,
      onDownloadProgress,
      onUploadProgress,
      responseType,
      headers,
      withCredentials = "same-origin",
      fetchOptions
    } = resolveConfig(config);
    let _fetch = envFetch || fetch;
    responseType = responseType ? (responseType + "").toLowerCase() : "text";
    let composedSignal = composeSignals(
      [signal, cancelToken && cancelToken.toAbortSignal()],
      timeout
    );
    let request = null;
    const unsubscribe = composedSignal && composedSignal.unsubscribe && (() => {
      composedSignal.unsubscribe();
    });
    let requestContentLength;
    try {
      if (onUploadProgress && supportsRequestStream && method !== "get" && method !== "head" && (requestContentLength = await resolveBodyLength(headers, data)) !== 0) {
        let _request = new Request(url, {
          method: "POST",
          body: data,
          duplex: "half"
        });
        let contentTypeHeader;
        if (utils$1.isFormData(data) && (contentTypeHeader = _request.headers.get("content-type"))) {
          headers.setContentType(contentTypeHeader);
        }
        if (_request.body) {
          const [onProgress, flush] = progressEventDecorator(
            requestContentLength,
            progressEventReducer(asyncDecorator(onUploadProgress))
          );
          data = trackStream(_request.body, DEFAULT_CHUNK_SIZE, onProgress, flush);
        }
      }
      if (!utils$1.isString(withCredentials)) {
        withCredentials = withCredentials ? "include" : "omit";
      }
      const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;
      const resolvedOptions = {
        ...fetchOptions,
        signal: composedSignal,
        method: method.toUpperCase(),
        headers: headers.normalize().toJSON(),
        body: data,
        duplex: "half",
        credentials: isCredentialsSupported ? withCredentials : void 0
      };
      request = isRequestSupported && new Request(url, resolvedOptions);
      let response = await (isRequestSupported ? _fetch(request, fetchOptions) : _fetch(url, resolvedOptions));
      const isStreamResponse = supportsResponseStream && (responseType === "stream" || responseType === "response");
      if (supportsResponseStream && (onDownloadProgress || isStreamResponse && unsubscribe)) {
        const options = {};
        ["status", "statusText", "headers"].forEach((prop) => {
          options[prop] = response[prop];
        });
        const responseContentLength = utils$1.toFiniteNumber(response.headers.get("content-length"));
        const [onProgress, flush] = onDownloadProgress && progressEventDecorator(
          responseContentLength,
          progressEventReducer(asyncDecorator(onDownloadProgress), true)
        ) || [];
        response = new Response(
          trackStream(response.body, DEFAULT_CHUNK_SIZE, onProgress, () => {
            flush && flush();
            unsubscribe && unsubscribe();
          }),
          options
        );
      }
      responseType = responseType || "text";
      let responseData = await resolvers[utils$1.findKey(resolvers, responseType) || "text"](
        response,
        config
      );
      !isStreamResponse && unsubscribe && unsubscribe();
      return await new Promise((resolve, reject) => {
        settle(resolve, reject, {
          data: responseData,
          headers: AxiosHeaders$1.from(response.headers),
          status: response.status,
          statusText: response.statusText,
          config,
          request
        });
      });
    } catch (err) {
      unsubscribe && unsubscribe();
      if (err && err.name === "TypeError" && /Load failed|fetch/i.test(err.message)) {
        throw Object.assign(
          new AxiosError$1(
            "Network Error",
            AxiosError$1.ERR_NETWORK,
            config,
            request,
            err && err.response
          ),
          {
            cause: err.cause || err
          }
        );
      }
      throw AxiosError$1.from(err, err && err.code, config, request, err && err.response);
    }
  };
};
const seedCache = /* @__PURE__ */ new Map();
const getFetch = (config) => {
  let env = config && config.env || {};
  const { fetch: fetch2, Request, Response } = env;
  const seeds = [Request, Response, fetch2];
  let len = seeds.length, i = len, seed, target, map = seedCache;
  while (i--) {
    seed = seeds[i];
    target = map.get(seed);
    target === void 0 && map.set(seed, target = i ? /* @__PURE__ */ new Map() : factory(env));
    map = target;
  }
  return target;
};
getFetch();
const knownAdapters = {
  http: httpAdapter,
  xhr: xhrAdapter,
  fetch: {
    get: getFetch
  }
};
utils$1.forEach(knownAdapters, (fn, value) => {
  if (fn) {
    try {
      Object.defineProperty(fn, "name", { value });
    } catch (e) {
    }
    Object.defineProperty(fn, "adapterName", { value });
  }
});
const renderReason = (reason) => `- ${reason}`;
const isResolvedHandle = (adapter) => utils$1.isFunction(adapter) || adapter === null || adapter === false;
function getAdapter$1(adapters2, config) {
  adapters2 = utils$1.isArray(adapters2) ? adapters2 : [adapters2];
  const { length } = adapters2;
  let nameOrAdapter;
  let adapter;
  const rejectedReasons = {};
  for (let i = 0; i < length; i++) {
    nameOrAdapter = adapters2[i];
    let id;
    adapter = nameOrAdapter;
    if (!isResolvedHandle(nameOrAdapter)) {
      adapter = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
      if (adapter === void 0) {
        throw new AxiosError$1(`Unknown adapter '${id}'`);
      }
    }
    if (adapter && (utils$1.isFunction(adapter) || (adapter = adapter.get(config)))) {
      break;
    }
    rejectedReasons[id || "#" + i] = adapter;
  }
  if (!adapter) {
    const reasons = Object.entries(rejectedReasons).map(
      ([id, state]) => `adapter ${id} ` + (state === false ? "is not supported by the environment" : "is not available in the build")
    );
    let s = length ? reasons.length > 1 ? "since :\n" + reasons.map(renderReason).join("\n") : " " + renderReason(reasons[0]) : "as no adapter specified";
    throw new AxiosError$1(
      `There is no suitable adapter to dispatch the request ` + s,
      "ERR_NOT_SUPPORT"
    );
  }
  return adapter;
}
const adapters = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: getAdapter$1,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: knownAdapters
};
function throwIfCancellationRequested(config) {
  if (config.cancelToken) {
    config.cancelToken.throwIfRequested();
  }
  if (config.signal && config.signal.aborted) {
    throw new CanceledError$1(null, config);
  }
}
function dispatchRequest(config) {
  throwIfCancellationRequested(config);
  config.headers = AxiosHeaders$1.from(config.headers);
  config.data = transformData.call(config, config.transformRequest);
  if (["post", "put", "patch"].indexOf(config.method) !== -1) {
    config.headers.setContentType("application/x-www-form-urlencoded", false);
  }
  const adapter = adapters.getAdapter(config.adapter || defaults.adapter, config);
  return adapter(config).then(
    function onAdapterResolution(response) {
      throwIfCancellationRequested(config);
      response.data = transformData.call(config, config.transformResponse, response);
      response.headers = AxiosHeaders$1.from(response.headers);
      return response;
    },
    function onAdapterRejection(reason) {
      if (!isCancel$1(reason)) {
        throwIfCancellationRequested(config);
        if (reason && reason.response) {
          reason.response.data = transformData.call(
            config,
            config.transformResponse,
            reason.response
          );
          reason.response.headers = AxiosHeaders$1.from(reason.response.headers);
        }
      }
      return Promise.reject(reason);
    }
  );
}
const validators$1 = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((type, i) => {
  validators$1[type] = function validator2(thing) {
    return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
  };
});
const deprecatedWarnings = {};
validators$1.transitional = function transitional(validator2, version, message) {
  function formatMessage(opt, desc) {
    return "[Axios v" + VERSION$1 + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
  }
  return (value, opt, opts) => {
    if (validator2 === false) {
      throw new AxiosError$1(
        formatMessage(opt, " has been removed" + (version ? " in " + version : "")),
        AxiosError$1.ERR_DEPRECATED
      );
    }
    if (version && !deprecatedWarnings[opt]) {
      deprecatedWarnings[opt] = true;
      console.warn(
        formatMessage(
          opt,
          " has been deprecated since v" + version + " and will be removed in the near future"
        )
      );
    }
    return validator2 ? validator2(value, opt, opts) : true;
  };
};
validators$1.spelling = function spelling(correctSpelling) {
  return (value, opt) => {
    console.warn(`${opt} is likely a misspelling of ${correctSpelling}`);
    return true;
  };
};
function assertOptions(options, schema, allowUnknown) {
  if (typeof options !== "object") {
    throw new AxiosError$1("options must be an object", AxiosError$1.ERR_BAD_OPTION_VALUE);
  }
  const keys = Object.keys(options);
  let i = keys.length;
  while (i-- > 0) {
    const opt = keys[i];
    const validator2 = schema[opt];
    if (validator2) {
      const value = options[opt];
      const result = value === void 0 || validator2(value, opt, options);
      if (result !== true) {
        throw new AxiosError$1(
          "option " + opt + " must be " + result,
          AxiosError$1.ERR_BAD_OPTION_VALUE
        );
      }
      continue;
    }
    if (allowUnknown !== true) {
      throw new AxiosError$1("Unknown option " + opt, AxiosError$1.ERR_BAD_OPTION);
    }
  }
}
const validator = {
  assertOptions,
  validators: validators$1
};
const validators = validator.validators;
let Axios$1 = class Axios {
  constructor(instanceConfig) {
    this.defaults = instanceConfig || {};
    this.interceptors = {
      request: new InterceptorManager(),
      response: new InterceptorManager()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(configOrUrl, config) {
    try {
      return await this._request(configOrUrl, config);
    } catch (err) {
      if (err instanceof Error) {
        let dummy = {};
        Error.captureStackTrace ? Error.captureStackTrace(dummy) : dummy = new Error();
        const stack = dummy.stack ? dummy.stack.replace(/^.+\n/, "") : "";
        try {
          if (!err.stack) {
            err.stack = stack;
          } else if (stack && !String(err.stack).endsWith(stack.replace(/^.+\n.+\n/, ""))) {
            err.stack += "\n" + stack;
          }
        } catch (e) {
        }
      }
      throw err;
    }
  }
  _request(configOrUrl, config) {
    if (typeof configOrUrl === "string") {
      config = config || {};
      config.url = configOrUrl;
    } else {
      config = configOrUrl || {};
    }
    config = mergeConfig$1(this.defaults, config);
    const { transitional: transitional2, paramsSerializer, headers } = config;
    if (transitional2 !== void 0) {
      validator.assertOptions(
        transitional2,
        {
          silentJSONParsing: validators.transitional(validators.boolean),
          forcedJSONParsing: validators.transitional(validators.boolean),
          clarifyTimeoutError: validators.transitional(validators.boolean),
          legacyInterceptorReqResOrdering: validators.transitional(validators.boolean)
        },
        false
      );
    }
    if (paramsSerializer != null) {
      if (utils$1.isFunction(paramsSerializer)) {
        config.paramsSerializer = {
          serialize: paramsSerializer
        };
      } else {
        validator.assertOptions(
          paramsSerializer,
          {
            encode: validators.function,
            serialize: validators.function
          },
          true
        );
      }
    }
    if (config.allowAbsoluteUrls !== void 0) ;
    else if (this.defaults.allowAbsoluteUrls !== void 0) {
      config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
    } else {
      config.allowAbsoluteUrls = true;
    }
    validator.assertOptions(
      config,
      {
        baseUrl: validators.spelling("baseURL"),
        withXsrfToken: validators.spelling("withXSRFToken")
      },
      true
    );
    config.method = (config.method || this.defaults.method || "get").toLowerCase();
    let contextHeaders = headers && utils$1.merge(headers.common, headers[config.method]);
    headers && utils$1.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (method) => {
      delete headers[method];
    });
    config.headers = AxiosHeaders$1.concat(contextHeaders, headers);
    const requestInterceptorChain = [];
    let synchronousRequestInterceptors = true;
    this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
      if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
        return;
      }
      synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
      const transitional3 = config.transitional || transitionalDefaults;
      const legacyInterceptorReqResOrdering = transitional3 && transitional3.legacyInterceptorReqResOrdering;
      if (legacyInterceptorReqResOrdering) {
        requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
      } else {
        requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
      }
    });
    const responseInterceptorChain = [];
    this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
      responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
    });
    let promise;
    let i = 0;
    let len;
    if (!synchronousRequestInterceptors) {
      const chain = [dispatchRequest.bind(this), void 0];
      chain.unshift(...requestInterceptorChain);
      chain.push(...responseInterceptorChain);
      len = chain.length;
      promise = Promise.resolve(config);
      while (i < len) {
        promise = promise.then(chain[i++], chain[i++]);
      }
      return promise;
    }
    len = requestInterceptorChain.length;
    let newConfig = config;
    while (i < len) {
      const onFulfilled = requestInterceptorChain[i++];
      const onRejected = requestInterceptorChain[i++];
      try {
        newConfig = onFulfilled(newConfig);
      } catch (error) {
        onRejected.call(this, error);
        break;
      }
    }
    try {
      promise = dispatchRequest.call(this, newConfig);
    } catch (error) {
      return Promise.reject(error);
    }
    i = 0;
    len = responseInterceptorChain.length;
    while (i < len) {
      promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
    }
    return promise;
  }
  getUri(config) {
    config = mergeConfig$1(this.defaults, config);
    const fullPath = buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls);
    return buildURL(fullPath, config.params, config.paramsSerializer);
  }
};
utils$1.forEach(["delete", "get", "head", "options"], function forEachMethodNoData(method) {
  Axios$1.prototype[method] = function(url, config) {
    return this.request(
      mergeConfig$1(config || {}, {
        method,
        url,
        data: (config || {}).data
      })
    );
  };
});
utils$1.forEach(["post", "put", "patch"], function forEachMethodWithData(method) {
  function generateHTTPMethod(isForm) {
    return function httpMethod(url, data, config) {
      return this.request(
        mergeConfig$1(config || {}, {
          method,
          headers: isForm ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url,
          data
        })
      );
    };
  }
  Axios$1.prototype[method] = generateHTTPMethod();
  Axios$1.prototype[method + "Form"] = generateHTTPMethod(true);
});
let CancelToken$1 = class CancelToken {
  constructor(executor) {
    if (typeof executor !== "function") {
      throw new TypeError("executor must be a function.");
    }
    let resolvePromise;
    this.promise = new Promise(function promiseExecutor(resolve) {
      resolvePromise = resolve;
    });
    const token = this;
    this.promise.then((cancel) => {
      if (!token._listeners) return;
      let i = token._listeners.length;
      while (i-- > 0) {
        token._listeners[i](cancel);
      }
      token._listeners = null;
    });
    this.promise.then = (onfulfilled) => {
      let _resolve;
      const promise = new Promise((resolve) => {
        token.subscribe(resolve);
        _resolve = resolve;
      }).then(onfulfilled);
      promise.cancel = function reject() {
        token.unsubscribe(_resolve);
      };
      return promise;
    };
    executor(function cancel(message, config, request) {
      if (token.reason) {
        return;
      }
      token.reason = new CanceledError$1(message, config, request);
      resolvePromise(token.reason);
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason) {
      throw this.reason;
    }
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(listener) {
    if (this.reason) {
      listener(this.reason);
      return;
    }
    if (this._listeners) {
      this._listeners.push(listener);
    } else {
      this._listeners = [listener];
    }
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(listener) {
    if (!this._listeners) {
      return;
    }
    const index = this._listeners.indexOf(listener);
    if (index !== -1) {
      this._listeners.splice(index, 1);
    }
  }
  toAbortSignal() {
    const controller = new AbortController();
    const abort = (err) => {
      controller.abort(err);
    };
    this.subscribe(abort);
    controller.signal.unsubscribe = () => this.unsubscribe(abort);
    return controller.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let cancel;
    const token = new CancelToken(function executor(c) {
      cancel = c;
    });
    return {
      token,
      cancel
    };
  }
};
function spread$1(callback) {
  return function wrap(arr) {
    return callback.apply(null, arr);
  };
}
function isAxiosError$1(payload) {
  return utils$1.isObject(payload) && payload.isAxiosError === true;
}
const HttpStatusCode$1 = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(HttpStatusCode$1).forEach(([key, value]) => {
  HttpStatusCode$1[value] = key;
});
function createInstance(defaultConfig) {
  const context = new Axios$1(defaultConfig);
  const instance = bind(Axios$1.prototype.request, context);
  utils$1.extend(instance, Axios$1.prototype, context, { allOwnKeys: true });
  utils$1.extend(instance, context, null, { allOwnKeys: true });
  instance.create = function create(instanceConfig) {
    return createInstance(mergeConfig$1(defaultConfig, instanceConfig));
  };
  return instance;
}
const axios = createInstance(defaults);
axios.Axios = Axios$1;
axios.CanceledError = CanceledError$1;
axios.CancelToken = CancelToken$1;
axios.isCancel = isCancel$1;
axios.VERSION = VERSION$1;
axios.toFormData = toFormData$1;
axios.AxiosError = AxiosError$1;
axios.Cancel = axios.CanceledError;
axios.all = function all(promises) {
  return Promise.all(promises);
};
axios.spread = spread$1;
axios.isAxiosError = isAxiosError$1;
axios.mergeConfig = mergeConfig$1;
axios.AxiosHeaders = AxiosHeaders$1;
axios.formToJSON = (thing) => formDataToJSON(utils$1.isHTMLForm(thing) ? new FormData(thing) : thing);
axios.getAdapter = adapters.getAdapter;
axios.HttpStatusCode = HttpStatusCode$1;
axios.default = axios;
const {
  Axios: Axios2,
  AxiosError: AxiosError2,
  CanceledError: CanceledError2,
  isCancel,
  CancelToken: CancelToken2,
  VERSION,
  all: all2,
  Cancel,
  isAxiosError,
  spread,
  toFormData,
  AxiosHeaders: AxiosHeaders2,
  HttpStatusCode,
  formToJSON,
  getAdapter,
  mergeConfig
} = axios;
const shortcutActionOrder = [
  "togglePlay",
  "prevPlay",
  "nextPlay",
  "volumeUp",
  "volumeDown",
  "toggleFavorite",
  "toggleWindow"
];
const shortcutModifierOrder = ["CommandOrControl", "Alt", "Shift"];
const shortcutScopeDefaults = {
  togglePlay: "global",
  prevPlay: "global",
  nextPlay: "global",
  volumeUp: "app",
  volumeDown: "app",
  toggleFavorite: "app",
  toggleWindow: "global"
};
const shortcutKeyDefaults = {
  togglePlay: "CommandOrControl+Alt+P",
  prevPlay: "CommandOrControl+Alt+Left",
  nextPlay: "CommandOrControl+Alt+Right",
  volumeUp: "CommandOrControl+Alt+Up",
  volumeDown: "CommandOrControl+Alt+Down",
  toggleFavorite: "CommandOrControl+Alt+L",
  toggleWindow: "CommandOrControl+Alt+Shift+M"
};
const modifierAliases = {
  commandorcontrol: "CommandOrControl",
  cmdorctrl: "CommandOrControl",
  cmd: "CommandOrControl",
  command: "CommandOrControl",
  control: "CommandOrControl",
  ctrl: "CommandOrControl",
  meta: "CommandOrControl",
  super: "CommandOrControl",
  win: "CommandOrControl",
  windows: "CommandOrControl",
  alt: "Alt",
  option: "Alt",
  shift: "Shift"
};
const namedKeyAliases = {
  left: "Left",
  arrowleft: "Left",
  right: "Right",
  arrowright: "Right",
  up: "Up",
  arrowup: "Up",
  down: "Down",
  arrowdown: "Down",
  esc: "Escape",
  escape: "Escape",
  enter: "Enter",
  return: "Enter",
  tab: "Tab",
  space: "Space",
  spacebar: "Space",
  " ": "Space",
  backspace: "Backspace",
  delete: "Delete",
  del: "Delete",
  insert: "Insert",
  ins: "Insert",
  home: "Home",
  end: "End",
  pageup: "PageUp",
  pagedown: "PageDown",
  plus: "Plus",
  "+": "Plus",
  equal: "Plus",
  "=": "Plus",
  minus: "Minus",
  "-": "Minus",
  mediaplaypause: "MediaPlayPause",
  mediaplay: "MediaPlayPause",
  medianexttrack: "MediaNextTrack",
  mediaprevioustrack: "MediaPreviousTrack",
  mediastop: "MediaStop"
};
const allowedNamedKeys = /* @__PURE__ */ new Set([
  "Left",
  "Right",
  "Up",
  "Down",
  "Escape",
  "Enter",
  "Tab",
  "Space",
  "Backspace",
  "Delete",
  "Insert",
  "Home",
  "End",
  "PageUp",
  "PageDown",
  "Plus",
  "Minus",
  "MediaPlayPause",
  "MediaNextTrack",
  "MediaPreviousTrack",
  "MediaStop"
]);
const functionKeyRegExp = /^F([1-9]|1\d|2[0-4])$/i;
const sharedReservedAccelerators = ["CommandOrControl+Shift+I", "F5"];
const platformReservedAccelerators = {
  darwin: ["CommandOrControl+Q", "CommandOrControl+W", "CommandOrControl+H"],
  win32: ["Alt+F4"],
  linux: ["Alt+F4"]
};
function normalizeModifierToken(token) {
  return modifierAliases[token.trim().toLowerCase()] ?? null;
}
function normalizeKeyToken(token) {
  const normalizedToken = token.trim();
  if (!normalizedToken) {
    return null;
  }
  if (normalizedToken.length === 1 && /[A-Za-z0-9]/.test(normalizedToken)) {
    return normalizedToken.toUpperCase();
  }
  const functionKeyMatch = normalizedToken.match(functionKeyRegExp);
  if (functionKeyMatch) {
    return `F${functionKeyMatch[1]}`;
  }
  const aliasKey = namedKeyAliases[normalizedToken.toLowerCase()];
  if (aliasKey) {
    return aliasKey;
  }
  if (allowedNamedKeys.has(normalizedToken)) {
    return normalizedToken;
  }
  return null;
}
function createDefaultShortcutConfig(action) {
  return {
    key: shortcutKeyDefaults[action],
    enabled: true,
    scope: shortcutScopeDefaults[action]
  };
}
function createDefaultShortcuts() {
  return shortcutActionOrder.reduce((result, action) => {
    result[action] = createDefaultShortcutConfig(action);
    return result;
  }, {});
}
createDefaultShortcuts();
function normalizeShortcutAccelerator(raw) {
  if (!raw || typeof raw !== "string") {
    return null;
  }
  const segments = raw.split("+").map((item) => item.trim()).filter(Boolean);
  if (segments.length === 0) {
    return null;
  }
  const modifiers = /* @__PURE__ */ new Set();
  let mainKey = null;
  for (const segment of segments) {
    const modifier = normalizeModifierToken(segment);
    if (modifier) {
      modifiers.add(modifier);
      continue;
    }
    const normalizedKey = normalizeKeyToken(segment);
    if (!normalizedKey || mainKey) {
      return null;
    }
    mainKey = normalizedKey;
  }
  if (!mainKey) {
    return null;
  }
  const orderedModifiers = shortcutModifierOrder.filter((modifier) => modifiers.has(modifier));
  return [...orderedModifiers, mainKey].join("+");
}
function normalizeShortcutScope(scope, action) {
  return scope === "global" || scope === "app" ? scope : shortcutScopeDefaults[action];
}
function normalizeShortcutConfig(action, value) {
  if (typeof value === "string") {
    const normalizedKey2 = normalizeShortcutAccelerator(value);
    return {
      key: normalizedKey2 ?? shortcutKeyDefaults[action],
      enabled: true,
      scope: shortcutScopeDefaults[action]
    };
  }
  if (!value || typeof value !== "object") {
    return createDefaultShortcutConfig(action);
  }
  const config = value;
  const normalizedKey = normalizeShortcutAccelerator(config.key ?? "");
  return {
    key: normalizedKey ?? shortcutKeyDefaults[action],
    enabled: config.enabled !== false,
    scope: normalizeShortcutScope(config.scope, action)
  };
}
function normalizeShortcutsConfig(input) {
  const result = createDefaultShortcuts();
  if (!input || typeof input !== "object") {
    return result;
  }
  const rawConfig = input;
  shortcutActionOrder.forEach((action) => {
    result[action] = normalizeShortcutConfig(action, rawConfig[action]);
  });
  return result;
}
function getShortcutConflicts(shortcuts) {
  const shortcutBuckets = /* @__PURE__ */ new Map();
  shortcutActionOrder.forEach((action) => {
    const config = shortcuts[action];
    if (!config.enabled) {
      return;
    }
    const normalizedKey = normalizeShortcutAccelerator(config.key);
    if (!normalizedKey) {
      return;
    }
    const bucketKey = `${config.scope}::${normalizedKey}`;
    const actions = shortcutBuckets.get(bucketKey) ?? [];
    actions.push(action);
    shortcutBuckets.set(bucketKey, actions);
  });
  const conflicts = [];
  shortcutBuckets.forEach((actions, key) => {
    if (actions.length < 2) {
      return;
    }
    const [scope, accelerator] = key.split("::");
    conflicts.push({
      key: accelerator,
      scope,
      actions
    });
  });
  return conflicts;
}
function getReservedAccelerators(platform2) {
  if (platform2 === "web") {
    return [...sharedReservedAccelerators];
  }
  return [...sharedReservedAccelerators, ...platformReservedAccelerators[platform2]];
}
function isModifierOnlyShortcut(shortcut) {
  const normalized = normalizeShortcutAccelerator(shortcut);
  if (!normalized) {
    return true;
  }
  const segments = normalized.split("+");
  const mainKey = segments[segments.length - 1];
  return shortcutModifierOrder.includes(mainKey);
}
const isProxy = false;
const proxyConfig = { "enable": false, "protocol": "http", "host": "127.0.0.1", "port": 7890 };
const enableRealIP = false;
const realIP = "";
const noAnimate = false;
const animationSpeed = 1;
const author = "Alger";
const authorUrl = "https://github.com/algerkong";
const musicApiPort = 30488;
const closeAction = "ask";
const musicQuality = "higher";
const lyricTranslationEngine = "none";
const fontFamily = "system-ui";
const fontScope = "global";
const autoPlay = false;
const downloadPath = "";
const language = "zh-CN";
const alwaysShowDownloadButton = false;
const unlimitedDownload = false;
const enableMusicUnblock = true;
const enabledMusicSources = ["migu", "kugou", "pyncmd"];
const showTopAction = false;
const contentZoomFactor = 1;
const autoTheme = false;
const manualTheme = "light";
const isMenuExpanded = false;
const customApiPlugin = "";
const customApiPluginName = "";
const lxMusicScripts = [];
const activeLxMusicApiId = null;
const enableGpuAcceleration = true;
const enableDiskCache = true;
const diskCacheDir = "";
const diskCacheMaxSizeMB = 4096;
const diskCacheCleanupPolicy = "lru";
const set = {
  isProxy,
  proxyConfig,
  enableRealIP,
  realIP,
  noAnimate,
  animationSpeed,
  author,
  authorUrl,
  musicApiPort,
  closeAction,
  musicQuality,
  lyricTranslationEngine,
  fontFamily,
  fontScope,
  autoPlay,
  downloadPath,
  language,
  alwaysShowDownloadButton,
  unlimitedDownload,
  enableMusicUnblock,
  enabledMusicSources,
  showTopAction,
  contentZoomFactor,
  autoTheme,
  manualTheme,
  isMenuExpanded,
  customApiPlugin,
  customApiPluginName,
  lxMusicScripts,
  activeLxMusicApiId,
  enableGpuAcceleration,
  enableDiskCache,
  diskCacheDir,
  diskCacheMaxSizeMB,
  diskCacheCleanupPolicy
};
let store$3;
function initializeConfig() {
  store$3 = new Store({
    name: "config",
    defaults: {
      set,
      shortcuts: createDefaultShortcuts()
    }
  });
  store$3.get("set.downloadPath") || store$3.set("set.downloadPath", electron.app.getPath("downloads"));
  store$3.get("set.diskCacheDir") || store$3.set("set.diskCacheDir", path__namespace.join(electron.app.getPath("userData"), "cache"));
  if (store$3.get("set.diskCacheMaxSizeMB") === void 0) {
    store$3.set("set.diskCacheMaxSizeMB", 4096);
  }
  if (!store$3.get("set.diskCacheCleanupPolicy")) {
    store$3.set("set.diskCacheCleanupPolicy", "lru");
  }
  if (store$3.get("set.enableDiskCache") === void 0) {
    store$3.set("set.enableDiskCache", true);
  }
  electron.ipcMain.on("set-store-value", (_, key, value) => {
    store$3.set(key, value);
  });
  electron.ipcMain.on("get-store-value", (_, key) => {
    const value = store$3.get(key);
    _.returnValue = value || "";
  });
  electron.ipcMain.on("update-gpu-acceleration", (event, enabled) => {
    try {
      console.log("GPU加速设置更新:", enabled);
      store$3.set("set.enableGpuAcceleration", enabled);
      event.sender.send("gpu-acceleration-updated", enabled);
      console.log("GPU加速设置已保存，重启应用后生效");
    } catch (error) {
      console.error("GPU加速设置更新失败:", error);
      const errorMessage = error instanceof Error ? error.message : String(error);
      event.sender.send("gpu-acceleration-update-error", errorMessage);
    }
  });
  return store$3;
}
function getStore() {
  return store$3;
}
const DEFAULT_CACHE_MAX_SIZE_MB = 4096;
const MIN_CACHE_SIZE_MB = 256;
const MAX_CACHE_SIZE_MB = 102400;
const DEFAULT_CLEANUP_POLICY = "lru";
const CACHE_ROOT_DIR_NAME = "cache";
const MUSIC_CACHE_DIR = "music";
const LYRIC_CACHE_DIR = "lyrics";
const AUDIO_EXTENSION_BY_CONTENT_TYPE = {
  "audio/mpeg": ".mp3",
  "audio/mp3": ".mp3",
  "audio/mp4": ".m4a",
  "audio/x-m4a": ".m4a",
  "audio/aac": ".aac",
  "audio/flac": ".flac",
  "audio/x-flac": ".flac",
  "audio/wav": ".wav",
  "audio/x-wav": ".wav",
  "audio/ogg": ".ogg",
  "audio/webm": ".webm"
};
class DiskCacheManager {
  metadataStore;
  pendingMusicDownloads = /* @__PURE__ */ new Map();
  constructor() {
    this.metadataStore = new Store({
      name: "disk-cache",
      defaults: {
        musicEntries: {},
        lyricEntries: {}
      }
    });
  }
  initialize() {
    this.ensureConfigDefaults();
    this.ensureDirectories();
  }
  getDefaultCacheDirectory() {
    return path__namespace.join(electron.app.getPath("userData"), CACHE_ROOT_DIR_NAME);
  }
  normalizeCacheDirectory(directory) {
    const trimmed = directory?.trim();
    if (!trimmed) {
      return this.getDefaultCacheDirectory();
    }
    if (path__namespace.isAbsolute(trimmed)) {
      return path__namespace.normalize(trimmed);
    }
    return path__namespace.resolve(trimmed);
  }
  normalizeCacheSize(maxSizeMB) {
    if (!Number.isFinite(maxSizeMB)) {
      return DEFAULT_CACHE_MAX_SIZE_MB;
    }
    return Math.min(MAX_CACHE_SIZE_MB, Math.max(MIN_CACHE_SIZE_MB, Math.floor(maxSizeMB)));
  }
  ensureConfigDefaults() {
    const configStore = getStore();
    if (!configStore) return;
    const defaultDirectory = this.getDefaultCacheDirectory();
    if (configStore.get("set.enableDiskCache") === void 0) {
      configStore.set("set.enableDiskCache", true);
    }
    if (!configStore.get("set.diskCacheDir")) {
      configStore.set("set.diskCacheDir", defaultDirectory);
    }
    if (configStore.get("set.diskCacheMaxSizeMB") === void 0) {
      configStore.set("set.diskCacheMaxSizeMB", DEFAULT_CACHE_MAX_SIZE_MB);
    }
    if (!configStore.get("set.diskCacheCleanupPolicy")) {
      configStore.set("set.diskCacheCleanupPolicy", DEFAULT_CLEANUP_POLICY);
    }
  }
  saveConfig(config) {
    const configStore = getStore();
    if (!configStore) return;
    configStore.set("set.enableDiskCache", config.enabled);
    configStore.set("set.diskCacheDir", config.directory);
    configStore.set("set.diskCacheMaxSizeMB", config.maxSizeMB);
    configStore.set("set.diskCacheCleanupPolicy", config.cleanupPolicy);
  }
  getMusicCacheDir(directory) {
    return path__namespace.join(directory, MUSIC_CACHE_DIR);
  }
  getLyricCacheDir(directory) {
    return path__namespace.join(directory, LYRIC_CACHE_DIR);
  }
  ensureDirectories(config) {
    const currentConfig = config ?? this.getCacheConfig();
    try {
      fs__namespace.mkdirSync(currentConfig.directory, { recursive: true });
      fs__namespace.mkdirSync(this.getMusicCacheDir(currentConfig.directory), { recursive: true });
      fs__namespace.mkdirSync(this.getLyricCacheDir(currentConfig.directory), { recursive: true });
    } catch (error) {
      console.error("创建缓存目录失败:", error);
    }
  }
  isPathInsideDirectory(filePath, directory) {
    const normalizedFile = path__namespace.resolve(filePath);
    const normalizedDir = path__namespace.resolve(directory);
    const relativePath = path__namespace.relative(normalizedDir, normalizedFile);
    return relativePath === "" || !relativePath.startsWith("..") && !path__namespace.isAbsolute(relativePath);
  }
  async moveFile(sourcePath, targetPath) {
    try {
      await fs__namespace.promises.rename(sourcePath, targetPath);
      return;
    } catch {
      await fs__namespace.promises.copyFile(sourcePath, targetPath);
      await fs__namespace.promises.unlink(sourcePath);
    }
  }
  generateAvailableFilePath(directory, fileName) {
    const extension = path__namespace.extname(fileName);
    const baseName = extension ? fileName.slice(0, -extension.length) : fileName;
    let nextPath = path__namespace.join(directory, fileName);
    let index = 1;
    while (fs__namespace.existsSync(nextPath)) {
      nextPath = path__namespace.join(directory, `${baseName}_${index}${extension}`);
      index++;
    }
    return nextPath;
  }
  async migrateEntriesToDirectory(type, oldDirectory, newDirectory) {
    let migratedCount = 0;
    if (type === "music") {
      const entries2 = this.getMusicEntries();
      for (const [key, entry] of Object.entries(entries2)) {
        if (!this.isPathInsideDirectory(entry.filePath, oldDirectory)) {
          continue;
        }
        if (!fs__namespace.existsSync(entry.filePath)) {
          delete entries2[key];
          continue;
        }
        try {
          const targetPath = this.generateAvailableFilePath(
            newDirectory,
            path__namespace.basename(entry.filePath)
          );
          await this.moveFile(entry.filePath, targetPath);
          const latestSize = fs__namespace.statSync(targetPath).size;
          entries2[key] = {
            ...entry,
            filePath: targetPath,
            size: latestSize
          };
          migratedCount++;
        } catch (error) {
          console.error(`迁移音乐缓存失败: ${key}`, error);
        }
      }
      this.setMusicEntries(entries2);
      return migratedCount;
    }
    const entries = this.getLyricEntries();
    for (const [key, entry] of Object.entries(entries)) {
      if (!this.isPathInsideDirectory(entry.filePath, oldDirectory)) {
        continue;
      }
      if (!fs__namespace.existsSync(entry.filePath)) {
        delete entries[key];
        continue;
      }
      try {
        const targetPath = this.generateAvailableFilePath(
          newDirectory,
          path__namespace.basename(entry.filePath)
        );
        await this.moveFile(entry.filePath, targetPath);
        const latestSize = fs__namespace.statSync(targetPath).size;
        entries[key] = {
          ...entry,
          filePath: targetPath,
          size: latestSize
        };
        migratedCount++;
      } catch (error) {
        console.error(`迁移歌词缓存失败: ${key}`, error);
      }
    }
    this.setLyricEntries(entries);
    return migratedCount;
  }
  async removeEntriesInDirectory(type, directory) {
    let removedCount = 0;
    if (type === "music") {
      const entries2 = this.getMusicEntries();
      for (const [key, entry] of Object.entries(entries2)) {
        if (!this.isPathInsideDirectory(entry.filePath, directory)) {
          continue;
        }
        if (fs__namespace.existsSync(entry.filePath)) {
          try {
            await fs__namespace.promises.unlink(entry.filePath);
          } catch (error) {
            console.error(`删除音乐缓存文件失败: ${entry.filePath}`, error);
          }
        }
        delete entries2[key];
        removedCount++;
      }
      this.setMusicEntries(entries2);
      return removedCount;
    }
    const entries = this.getLyricEntries();
    for (const [key, entry] of Object.entries(entries)) {
      if (!this.isPathInsideDirectory(entry.filePath, directory)) {
        continue;
      }
      if (fs__namespace.existsSync(entry.filePath)) {
        try {
          await fs__namespace.promises.unlink(entry.filePath);
        } catch (error) {
          console.error(`删除歌词缓存文件失败: ${entry.filePath}`, error);
        }
      }
      delete entries[key];
      removedCount++;
    }
    this.setLyricEntries(entries);
    return removedCount;
  }
  async cleanupCacheDirectory(oldDirectory) {
    const oldMusicDir = this.getMusicCacheDir(oldDirectory);
    const oldLyricDir = this.getLyricCacheDir(oldDirectory);
    for (const targetDir of [oldMusicDir, oldLyricDir, oldDirectory]) {
      if (!fs__namespace.existsSync(targetDir)) {
        continue;
      }
      try {
        const files = await fs__namespace.promises.readdir(targetDir);
        if (files.length === 0) {
          await fs__namespace.promises.rmdir(targetDir);
        }
      } catch (error) {
        console.warn(`清理缓存目录失败: ${targetDir}`, error);
      }
    }
  }
  getCacheConfig() {
    const configStore = getStore();
    const defaultDirectory = this.getDefaultCacheDirectory();
    const enabled = Boolean(configStore?.get("set.enableDiskCache") ?? true);
    const directory = this.normalizeCacheDirectory(
      String(configStore?.get("set.diskCacheDir") ?? defaultDirectory)
    );
    const rawMaxSize = Number(
      configStore?.get("set.diskCacheMaxSizeMB") ?? DEFAULT_CACHE_MAX_SIZE_MB
    );
    const maxSizeMB = this.normalizeCacheSize(rawMaxSize);
    const rawPolicy = String(
      configStore?.get("set.diskCacheCleanupPolicy") ?? DEFAULT_CLEANUP_POLICY
    );
    const cleanupPolicy = rawPolicy === "fifo" ? "fifo" : "lru";
    const normalizedConfig = {
      enabled,
      directory,
      maxSizeMB,
      cleanupPolicy
    };
    this.saveConfig(normalizedConfig);
    return normalizedConfig;
  }
  async updateCacheConfig(partial) {
    const current = this.getCacheConfig();
    const updated = {
      enabled: partial.enabled ?? current.enabled,
      directory: this.normalizeCacheDirectory(partial.directory ?? current.directory),
      maxSizeMB: this.normalizeCacheSize(partial.maxSizeMB ?? current.maxSizeMB),
      cleanupPolicy: partial.cleanupPolicy === "fifo" || partial.cleanupPolicy === "lru" ? partial.cleanupPolicy : current.cleanupPolicy
    };
    this.saveConfig(updated);
    this.ensureDirectories(updated);
    await this.enforceCacheLimit();
    return updated;
  }
  async switchCacheDirectory(payload) {
    const currentConfig = this.getCacheConfig();
    const targetDirectory = this.normalizeCacheDirectory(payload.directory);
    const action = payload.action === "migrate" || payload.action === "destroy" || payload.action === "keep" ? payload.action : "keep";
    if (targetDirectory === currentConfig.directory) {
      return {
        success: true,
        config: currentConfig,
        migratedFiles: 0,
        destroyedFiles: 0
      };
    }
    await this.pruneMissingEntries();
    const oldDirectory = currentConfig.directory;
    const oldMusicDir = this.getMusicCacheDir(oldDirectory);
    const oldLyricDir = this.getLyricCacheDir(oldDirectory);
    const newMusicDir = this.getMusicCacheDir(targetDirectory);
    const newLyricDir = this.getLyricCacheDir(targetDirectory);
    let migratedFiles = 0;
    let destroyedFiles = 0;
    try {
      fs__namespace.mkdirSync(targetDirectory, { recursive: true });
      fs__namespace.mkdirSync(newMusicDir, { recursive: true });
      fs__namespace.mkdirSync(newLyricDir, { recursive: true });
      if (action === "migrate") {
        migratedFiles += await this.migrateEntriesToDirectory("music", oldMusicDir, newMusicDir);
        migratedFiles += await this.migrateEntriesToDirectory("lyrics", oldLyricDir, newLyricDir);
      } else if (action === "destroy") {
        destroyedFiles += await this.removeEntriesInDirectory("music", oldMusicDir);
        destroyedFiles += await this.removeEntriesInDirectory("lyrics", oldLyricDir);
        await this.cleanupCacheDirectory(oldDirectory);
      }
      const updatedConfig = {
        ...currentConfig,
        directory: targetDirectory
      };
      this.saveConfig(updatedConfig);
      this.ensureDirectories(updatedConfig);
      await this.enforceCacheLimit();
      return {
        success: true,
        config: updatedConfig,
        migratedFiles,
        destroyedFiles
      };
    } catch (error) {
      console.error("切换缓存目录失败:", error);
      return {
        success: false,
        config: currentConfig,
        migratedFiles,
        destroyedFiles
      };
    }
  }
  getMusicEntries() {
    return this.metadataStore.get("musicEntries");
  }
  getLyricEntries() {
    return this.metadataStore.get("lyricEntries");
  }
  setMusicEntries(entries) {
    this.metadataStore.set("musicEntries", entries);
  }
  setLyricEntries(entries) {
    this.metadataStore.set("lyricEntries", entries);
  }
  buildMusicKey(songId, source) {
    const safeSource = (source || "unknown").replace(/[^a-zA-Z0-9_-]/g, "_");
    return `${songId}_${safeSource}`;
  }
  buildLyricKey(songId) {
    return String(songId);
  }
  buildUrlHash(url) {
    return node_crypto.createHash("sha1").update(url).digest("hex");
  }
  toLocalUrl(filePath) {
    const normalized = path__namespace.normalize(filePath).replace(/\\/g, "/");
    return `local:///${encodeURIComponent(normalized)}`;
  }
  isRemoteAudioUrl(url) {
    return /^https?:\/\//i.test(url);
  }
  getExtensionFromUrl(url) {
    try {
      const pathname = new URL(url).pathname;
      const ext = path__namespace.extname(pathname).toLowerCase();
      if (ext && ext.length <= 6) {
        return ext;
      }
    } catch {
    }
    return "";
  }
  getExtensionFromContentType(contentType) {
    if (!contentType) {
      return "";
    }
    const normalizedType = contentType.split(";")[0].trim().toLowerCase();
    return AUDIO_EXTENSION_BY_CONTENT_TYPE[normalizedType] || "";
  }
  resolveAudioExtension(url, contentType) {
    const urlExtension = this.getExtensionFromUrl(url);
    if (urlExtension) {
      return urlExtension;
    }
    const contentTypeExtension = this.getExtensionFromContentType(contentType);
    if (contentTypeExtension) {
      return contentTypeExtension;
    }
    return ".mp3";
  }
  async pruneMissingEntries() {
    let musicEntriesChanged = false;
    const musicEntries = this.getMusicEntries();
    const nextMusicEntries = { ...musicEntries };
    for (const [key, entry] of Object.entries(musicEntries)) {
      if (!fs__namespace.existsSync(entry.filePath)) {
        delete nextMusicEntries[key];
        musicEntriesChanged = true;
        continue;
      }
      try {
        const currentSize = fs__namespace.statSync(entry.filePath).size;
        if (currentSize !== entry.size) {
          nextMusicEntries[key] = {
            ...entry,
            size: currentSize
          };
          musicEntriesChanged = true;
        }
      } catch {
        delete nextMusicEntries[key];
        musicEntriesChanged = true;
      }
    }
    if (musicEntriesChanged) {
      this.setMusicEntries(nextMusicEntries);
    }
    let lyricEntriesChanged = false;
    const lyricEntries = this.getLyricEntries();
    const nextLyricEntries = { ...lyricEntries };
    for (const [key, entry] of Object.entries(lyricEntries)) {
      if (!fs__namespace.existsSync(entry.filePath)) {
        delete nextLyricEntries[key];
        lyricEntriesChanged = true;
        continue;
      }
      try {
        const currentSize = fs__namespace.statSync(entry.filePath).size;
        if (currentSize !== entry.size) {
          nextLyricEntries[key] = {
            ...entry,
            size: currentSize
          };
          lyricEntriesChanged = true;
        }
      } catch {
        delete nextLyricEntries[key];
        lyricEntriesChanged = true;
      }
    }
    if (lyricEntriesChanged) {
      this.setLyricEntries(nextLyricEntries);
    }
  }
  getEvictionItems() {
    const musicItems = Object.entries(this.getMusicEntries()).map(
      ([key, entry]) => ({
        type: "music",
        key,
        filePath: entry.filePath,
        size: entry.size,
        createdAt: entry.createdAt,
        lastAccessAt: entry.lastAccessAt
      })
    );
    const lyricItems = Object.entries(this.getLyricEntries()).map(
      ([key, entry]) => ({
        type: "lyrics",
        key,
        filePath: entry.filePath,
        size: entry.size,
        createdAt: entry.createdAt,
        lastAccessAt: entry.lastAccessAt
      })
    );
    return [...musicItems, ...lyricItems];
  }
  async removeEntry(type, key) {
    if (type === "music") {
      const entries2 = this.getMusicEntries();
      const entry2 = entries2[key];
      if (!entry2) return 0;
      if (fs__namespace.existsSync(entry2.filePath)) {
        try {
          await fs__namespace.promises.unlink(entry2.filePath);
        } catch (error) {
          console.error("删除音乐缓存文件失败:", error);
        }
      }
      delete entries2[key];
      this.setMusicEntries(entries2);
      return entry2.size;
    }
    const entries = this.getLyricEntries();
    const entry = entries[key];
    if (!entry) return 0;
    if (fs__namespace.existsSync(entry.filePath)) {
      try {
        await fs__namespace.promises.unlink(entry.filePath);
      } catch (error) {
        console.error("删除歌词缓存文件失败:", error);
      }
    }
    delete entries[key];
    this.setLyricEntries(entries);
    return entry.size;
  }
  async enforceCacheLimit() {
    const config = this.getCacheConfig();
    await this.pruneMissingEntries();
    const maxBytes = config.maxSizeMB * 1024 * 1024;
    const items = this.getEvictionItems();
    let totalBytes = items.reduce((sum, item) => sum + item.size, 0);
    if (totalBytes <= maxBytes) {
      return;
    }
    items.sort((a, b) => {
      if (config.cleanupPolicy === "fifo") {
        return a.createdAt - b.createdAt;
      }
      return a.lastAccessAt - b.lastAccessAt;
    });
    for (const item of items) {
      if (totalBytes <= maxBytes) break;
      const removedSize = await this.removeEntry(item.type, item.key);
      totalBytes -= removedSize;
    }
  }
  updateMusicAccess(key) {
    const entries = this.getMusicEntries();
    const entry = entries[key];
    if (!entry) return;
    entries[key] = {
      ...entry,
      lastAccessAt: Date.now(),
      playCount: entry.playCount + 1
    };
    this.setMusicEntries(entries);
  }
  updateLyricAccess(key) {
    const entries = this.getLyricEntries();
    const entry = entries[key];
    if (!entry) return;
    entries[key] = {
      ...entry,
      lastAccessAt: Date.now()
    };
    this.setLyricEntries(entries);
  }
  async getCachedMusicUrl(payload) {
    const key = this.buildMusicKey(payload.songId, payload.source);
    const entries = this.getMusicEntries();
    const entry = entries[key];
    if (!entry) return null;
    if (!fs__namespace.existsSync(entry.filePath)) {
      delete entries[key];
      this.setMusicEntries(entries);
      return null;
    }
    if (entry.urlHash !== this.buildUrlHash(payload.url)) {
      return null;
    }
    this.updateMusicAccess(key);
    return this.toLocalUrl(entry.filePath);
  }
  async downloadAndCacheMusic(payload) {
    const config = this.getCacheConfig();
    if (!config.enabled || !this.isRemoteAudioUrl(payload.url)) {
      return;
    }
    this.ensureDirectories(config);
    const key = this.buildMusicKey(payload.songId, payload.source);
    const source = payload.source || "unknown";
    const urlHash = this.buildUrlHash(payload.url);
    const musicDir = this.getMusicCacheDir(config.directory);
    const existingEntry = this.getMusicEntries()[key];
    if (existingEntry && existingEntry.urlHash === urlHash && fs__namespace.existsSync(existingEntry.filePath)) {
      return;
    }
    const tempFilePath = path__namespace.join(musicDir, `${key}_${Date.now()}.tmp`);
    let contentType;
    try {
      const response = await axios({
        url: payload.url,
        method: "GET",
        responseType: "stream",
        timeout: 3e4,
        maxRedirects: 5
      });
      contentType = typeof response.headers["content-type"] === "string" ? response.headers["content-type"] : void 0;
      const writer = fs__namespace.createWriteStream(tempFilePath);
      await new Promise((resolve, reject) => {
        response.data.on("error", reject);
        writer.on("error", reject);
        writer.on("finish", resolve);
        response.data.pipe(writer);
      });
      const extension = this.resolveAudioExtension(payload.url, contentType);
      const filePath = path__namespace.join(musicDir, `${key}_${urlHash}${extension}`);
      if (fs__namespace.existsSync(filePath)) {
        await fs__namespace.promises.unlink(tempFilePath);
      } else {
        await fs__namespace.promises.rename(tempFilePath, filePath);
      }
      if (existingEntry?.filePath && existingEntry.filePath !== filePath && fs__namespace.existsSync(existingEntry.filePath)) {
        await fs__namespace.promises.unlink(existingEntry.filePath);
      }
      const size = fs__namespace.statSync(filePath).size;
      const now = Date.now();
      const entries = this.getMusicEntries();
      entries[key] = {
        key,
        songId: payload.songId,
        source,
        filePath,
        urlHash,
        size,
        createdAt: existingEntry?.createdAt || now,
        lastAccessAt: now,
        playCount: (existingEntry?.playCount || 0) + 1,
        title: payload.title,
        artist: payload.artist
      };
      this.setMusicEntries(entries);
      await this.enforceCacheLimit();
    } catch (error) {
      console.error(`缓存音乐失败: ${payload.songId}`, error);
      if (fs__namespace.existsSync(tempFilePath)) {
        try {
          await fs__namespace.promises.unlink(tempFilePath);
        } catch {
        }
      }
    }
  }
  queueMusicCache(payload) {
    const key = this.buildMusicKey(payload.songId, payload.source);
    const task = this.pendingMusicDownloads.get(key);
    if (task) return;
    const pendingTask = this.downloadAndCacheMusic(payload).finally(() => {
      this.pendingMusicDownloads.delete(key);
    });
    this.pendingMusicDownloads.set(key, pendingTask);
  }
  async resolveMusicUrl(payload) {
    if (!payload || !payload.url || !payload.songId) {
      return {
        url: payload?.url || "",
        cached: false,
        queued: false
      };
    }
    if (/^(local|file):\/\//i.test(payload.url)) {
      return {
        url: payload.url,
        cached: true,
        queued: false
      };
    }
    const config = this.getCacheConfig();
    if (!config.enabled) {
      return {
        url: payload.url,
        cached: false,
        queued: false
      };
    }
    await this.pruneMissingEntries();
    const cachedUrl = await this.getCachedMusicUrl(payload);
    if (cachedUrl) {
      return {
        url: cachedUrl,
        cached: true,
        queued: false
      };
    }
    this.queueMusicCache(payload);
    return {
      url: payload.url,
      cached: false,
      queued: true
    };
  }
  async cacheLyric(songId, lyricData) {
    try {
      const config = this.getCacheConfig();
      if (!config.enabled) {
        return false;
      }
      this.ensureDirectories(config);
      const key = this.buildLyricKey(songId);
      const lyricDir = this.getLyricCacheDir(config.directory);
      const filePath = path__namespace.join(lyricDir, `${key}.json`);
      const content = JSON.stringify(lyricData);
      await fs__namespace.promises.writeFile(filePath, content, "utf8");
      const now = Date.now();
      const entries = this.getLyricEntries();
      entries[key] = {
        key,
        songId,
        filePath,
        size: Buffer.byteLength(content, "utf8"),
        createdAt: entries[key]?.createdAt || now,
        lastAccessAt: now
      };
      this.setLyricEntries(entries);
      await this.enforceCacheLimit();
      return true;
    } catch (error) {
      console.error("缓存歌词失败:", error);
      return false;
    }
  }
  async getCachedLyric(songId) {
    try {
      const config = this.getCacheConfig();
      if (!config.enabled) {
        return void 0;
      }
      const key = this.buildLyricKey(songId);
      const entries = this.getLyricEntries();
      const entry = entries[key];
      if (!entry) {
        return void 0;
      }
      if (!fs__namespace.existsSync(entry.filePath)) {
        delete entries[key];
        this.setLyricEntries(entries);
        return void 0;
      }
      const content = await fs__namespace.promises.readFile(entry.filePath, "utf8");
      this.updateLyricAccess(key);
      return JSON.parse(content);
    } catch (error) {
      console.error("读取缓存歌词失败:", error);
      return void 0;
    }
  }
  async clearByType(type) {
    if (type === "music") {
      const keys2 = Object.keys(this.getMusicEntries());
      for (const key of keys2) {
        await this.removeEntry("music", key);
      }
      return;
    }
    const keys = Object.keys(this.getLyricEntries());
    for (const key of keys) {
      await this.removeEntry("lyrics", key);
    }
  }
  async clearCache(scope = "all") {
    try {
      if (scope === "all" || scope === "music") {
        await this.clearByType("music");
      }
      if (scope === "all" || scope === "lyrics") {
        await this.clearByType("lyrics");
      }
      return true;
    } catch (error) {
      console.error("清理缓存失败:", error);
      return false;
    }
  }
  async clearLyricCache() {
    return await this.clearCache("lyrics");
  }
  async getCacheStats() {
    const config = this.getCacheConfig();
    await this.pruneMissingEntries();
    const musicEntries = Object.values(this.getMusicEntries());
    const lyricEntries = Object.values(this.getLyricEntries());
    const musicSizeBytes = musicEntries.reduce((sum, entry) => sum + entry.size, 0);
    const lyricSizeBytes = lyricEntries.reduce((sum, entry) => sum + entry.size, 0);
    const totalSizeBytes = musicSizeBytes + lyricSizeBytes;
    const totalLimitBytes = config.maxSizeMB * 1024 * 1024;
    const usage = totalLimitBytes > 0 ? Math.min(1, totalSizeBytes / totalLimitBytes) : 0;
    return {
      enabled: config.enabled,
      directory: config.directory,
      maxSizeMB: config.maxSizeMB,
      cleanupPolicy: config.cleanupPolicy,
      totalSizeBytes,
      musicSizeBytes,
      lyricSizeBytes,
      totalFiles: musicEntries.length + lyricEntries.length,
      musicFiles: musicEntries.length,
      lyricFiles: lyricEntries.length,
      usage
    };
  }
}
const cacheManager = new DiskCacheManager();
function initializeCacheManager() {
  const CLEAR_LYRIC_CHANNELS = ["clear-lyric-cache", "clear-lyrics-cache"];
  cacheManager.initialize();
  electron.ipcMain.handle("cache-lyric", async (_, id, lyricData) => {
    return await cacheManager.cacheLyric(id, lyricData);
  });
  electron.ipcMain.handle("get-cached-lyric", async (_, id) => {
    return await cacheManager.getCachedLyric(id);
  });
  electron.ipcMain.handle("resolve-cached-music-url", async (_, payload) => {
    return await cacheManager.resolveMusicUrl(payload);
  });
  electron.ipcMain.handle("get-disk-cache-config", async () => {
    return cacheManager.getCacheConfig();
  });
  electron.ipcMain.handle("set-disk-cache-config", async (_, partial) => {
    return await cacheManager.updateCacheConfig(partial);
  });
  electron.ipcMain.handle("switch-disk-cache-directory", async (_, payload) => {
    return await cacheManager.switchCacheDirectory(payload);
  });
  electron.ipcMain.handle("get-disk-cache-stats", async () => {
    return await cacheManager.getCacheStats();
  });
  electron.ipcMain.handle("clear-disk-cache", async (_, scope = "all") => {
    return await cacheManager.clearCache(scope);
  });
  for (const channel of CLEAR_LYRIC_CHANNELS) {
    electron.ipcMain.handle(channel, async () => {
      return await cacheManager.clearLyricCache();
    });
  }
}
const MAX_CONCURRENT_DOWNLOADS = 3;
const downloadQueue = [];
let activeDownloads = 0;
const downloadStore = new Store({
  name: "downloads",
  defaults: {
    history: []
  }
});
const audioCacheStore = new Store({
  name: "audioCache",
  defaults: {
    cache: {}
  }
});
const sentNotifications = /* @__PURE__ */ new Map();
function initializeFileManager() {
  electron.protocol.registerFileProtocol("local", (request, callback) => {
    try {
      const url = request.url;
      let filePath = decodeURIComponent(url.replace("local:///", ""));
      if (/^\/[a-zA-Z]:\//.test(filePath)) {
        filePath = filePath.slice(1);
      }
      filePath = path__namespace.normalize(filePath);
      if (!fs__namespace.existsSync(filePath)) {
        console.error("File not found:", filePath);
        callback({ error: -6 });
        return;
      }
      callback({ path: filePath });
    } catch (error) {
      console.error("Error handling local protocol:", error);
      callback({ error: -2 });
    }
  });
  electron.ipcMain.handle("check-file-exists", (_, filePath) => {
    try {
      return fs__namespace.existsSync(filePath);
    } catch (error) {
      console.error("Error checking if file exists:", error);
      return false;
    }
  });
  electron.ipcMain.handle("get-supported-audio-formats", () => {
    return {
      formats: [
        { ext: "mp3", name: "MP3" },
        { ext: "m4a", name: "M4A/AAC" },
        { ext: "flac", name: "FLAC" },
        { ext: "wav", name: "WAV" },
        { ext: "ogg", name: "OGG Vorbis" },
        { ext: "aac", name: "AAC" }
      ],
      default: "mp3"
    };
  });
  electron.ipcMain.handle("select-directory", async () => {
    const result = await electron.dialog.showOpenDialog({
      properties: ["openDirectory"],
      title: "选择目录"
    });
    return result;
  });
  electron.ipcMain.on("open-directory", (_, filePath) => {
    try {
      if (!filePath) {
        console.error("无效的文件路径: 路径为空");
        return;
      }
      const normalizedPath = path__namespace.normalize(filePath);
      if (fs__namespace.statSync(normalizedPath).isDirectory()) {
        electron.shell.openPath(normalizedPath);
      } else {
        electron.shell.showItemInFolder(normalizedPath);
      }
    } catch (error) {
      console.error("打开路径失败:", error);
    }
  });
  electron.ipcMain.handle("get-downloads-path", () => {
    return electron.app.getPath("downloads");
  });
  electron.ipcMain.handle("get-store-value", (_, key) => {
    const store2 = new Store();
    return store2.get(key);
  });
  electron.ipcMain.on("set-store-value", (_, key, value) => {
    const store2 = new Store();
    store2.set(key, value);
  });
  electron.ipcMain.on("download-music", handleDownloadRequest);
  electron.ipcMain.handle("check-music-downloaded", (_, filename) => {
    const store2 = new Store();
    const downloadPath2 = store2.get("set.downloadPath") || electron.app.getPath("downloads");
    const filePath = path__namespace.join(downloadPath2, `${filename}.mp3`);
    return fs__namespace.existsSync(filePath);
  });
  electron.ipcMain.handle("delete-downloaded-music", async (_, filePath) => {
    try {
      if (fs__namespace.existsSync(filePath)) {
        try {
          await fs__namespace.promises.unlink(filePath);
        } catch (error) {
          console.error("Error deleting file:", error);
        }
        const store2 = new Store();
        const songInfos = store2.get("downloadedSongs", {});
        delete songInfos[filePath];
        store2.set("downloadedSongs", songInfos);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Error deleting file:", error);
      return false;
    }
  });
  electron.ipcMain.handle("get-downloaded-music", async () => {
    try {
      const store2 = new Store();
      const songInfos = store2.get("downloadedSongs", {});
      const entriesArray = Object.entries(songInfos);
      const validEntriesPromises = await Promise.all(
        entriesArray.map(async ([path2, info]) => {
          try {
            const exists = await fs__namespace.promises.access(path2).then(() => true).catch(() => false);
            return exists ? info : null;
          } catch (error) {
            console.error("Error checking file existence:", error);
            return null;
          }
        })
      );
      const validSongs = validEntriesPromises.filter((song) => song !== null).sort((a, b) => (b.downloadTime || 0) - (a.downloadTime || 0));
      const newSongInfos = validSongs.reduce((acc, song) => {
        if (song && song.path) {
          acc[song.path] = song;
        }
        return acc;
      }, {});
      store2.set("downloadedSongs", newSongInfos);
      return validSongs;
    } catch (error) {
      console.error("Error getting downloaded music:", error);
      return [];
    }
  });
  electron.ipcMain.handle("check-song-downloaded", (_, songId) => {
    const store2 = new Store();
    const songInfos = store2.get("downloadedSongs", {});
    for (const [path2, info] of Object.entries(songInfos)) {
      if (info.id === songId && fs__namespace.existsSync(path2)) {
        return {
          isDownloaded: true,
          localPath: `local://${path2}`,
          songInfo: info
        };
      }
    }
    return {
      isDownloaded: false,
      localPath: "",
      songInfo: null
    };
  });
  electron.ipcMain.handle(
    "save-lyric-file",
    async (_, { filename, lrcContent }) => {
      try {
        const configStore = getStore();
        const downloadPath2 = configStore.get("set.downloadPath") || electron.app.getPath("downloads");
        const sanitizedName = sanitizeFilename(filename);
        let filePath = path__namespace.join(downloadPath2, `${sanitizedName}.lrc`);
        let counter = 1;
        while (fs__namespace.existsSync(filePath)) {
          filePath = path__namespace.join(downloadPath2, `${sanitizedName} (${counter}).lrc`);
          counter++;
        }
        await fs__namespace.promises.writeFile(filePath, lrcContent, "utf-8");
        return { success: true, path: filePath };
      } catch (error) {
        console.error("保存歌词文件失败:", error);
        return { success: false, error: error.message };
      }
    }
  );
  electron.ipcMain.on("clear-downloads-history", () => {
    downloadStore.set("history", []);
  });
  electron.ipcMain.handle("clear-downloaded-music", () => {
    const store2 = new Store();
    store2.set("downloadedSongs", {});
    return true;
  });
  electron.ipcMain.on("clear-audio-cache", () => {
    audioCacheStore.set("cache", {});
    const tempDir = path__namespace.join(electron.app.getPath("userData"), "AudioCache");
    if (fs__namespace.existsSync(tempDir)) {
      try {
        fs__namespace.readdirSync(tempDir).forEach((file) => {
          const filePath = path__namespace.join(tempDir, file);
          if (file.endsWith(".mp3") || file.endsWith(".m4a")) {
            fs__namespace.unlinkSync(filePath);
          }
        });
      } catch (error) {
        console.error("清除音频缓存文件失败:", error);
      }
    }
  });
  electron.ipcMain.handle("import-custom-api-plugin", async () => {
    const result = await electron.dialog.showOpenDialog({
      title: "选择自定义音源配置文件",
      filters: [{ name: "JSON Files", extensions: ["json"] }],
      properties: ["openFile"]
    });
    if (result.canceled || result.filePaths.length === 0) {
      return null;
    }
    const filePath = result.filePaths[0];
    try {
      const fileContent = fs__namespace.readFileSync(filePath, "utf-8");
      const pluginData = JSON.parse(fileContent);
      if (!pluginData.name || !pluginData.apiUrl) {
        throw new Error("无效的插件文件，缺少 name 或 apiUrl 字段。");
      }
      return {
        name: pluginData.name,
        content: fileContent
        // 返回完整的JSON字符串
      };
    } catch (error) {
      console.error("读取或解析插件文件失败:", error);
      throw new Error(`文件读取或解析失败: ${error.message}`);
    }
  });
  electron.ipcMain.handle("import-lx-music-script", async () => {
    const result = await electron.dialog.showOpenDialog({
      title: "选择落雪音源脚本文件",
      filters: [{ name: "JavaScript Files", extensions: ["js"] }],
      properties: ["openFile"]
    });
    if (result.canceled || result.filePaths.length === 0) {
      return null;
    }
    const filePath = result.filePaths[0];
    try {
      const fileContent = fs__namespace.readFileSync(filePath, "utf-8");
      if (!fileContent.includes("globalThis.lx") && !fileContent.includes("lx.on") && !fileContent.includes("EVENT_NAMES")) {
        throw new Error("无效的落雪音源脚本，未找到 globalThis.lx 相关代码。");
      }
      const hasMetaComment = fileContent.includes("@name");
      if (!hasMetaComment) {
        console.warn("警告: 脚本缺少 @name 元信息注释");
      }
      return {
        name: path__namespace.basename(filePath, ".js"),
        content: fileContent
      };
    } catch (error) {
      console.error("读取落雪音源脚本失败:", error);
      throw new Error(`脚本读取失败: ${error.message}`);
    }
  });
}
function handleDownloadRequest(event, {
  url,
  filename,
  songInfo,
  type
}) {
  if (downloadQueue.some((item) => item.filename === filename)) {
    event.reply("music-download-error", {
      filename,
      error: "该歌曲已在下载队列中"
    });
    return;
  }
  const store2 = new Store();
  const songInfos = store2.get("downloadedSongs", {});
  const isDownloaded = songInfo?.id && Object.values(songInfos).some((info) => info.id === songInfo.id);
  if (isDownloaded) {
    event.reply("music-download-error", {
      filename,
      error: "该歌曲已下载"
    });
    return;
  }
  downloadQueue.push({ url, filename, songInfo, type });
  event.reply("music-download-queued", {
    filename,
    songInfo
  });
  processDownloadQueue(event);
}
async function processDownloadQueue(event) {
  if (activeDownloads >= MAX_CONCURRENT_DOWNLOADS || downloadQueue.length === 0) {
    return;
  }
  const { url, filename, songInfo, type } = downloadQueue.shift();
  activeDownloads++;
  try {
    await downloadMusic(event, { url, filename, songInfo, type });
  } finally {
    activeDownloads--;
    processDownloadQueue(event);
  }
}
function sanitizeFilename(filename) {
  return filename.replace(/[<>:"/\\|?*]/g, "_").replace(/\s+/g, " ").trim();
}
async function downloadMusic(event, {
  url,
  filename,
  songInfo,
  type = "mp3"
}) {
  let finalFilePath = "";
  let writer = null;
  let tempFilePath = "";
  try {
    const configStore = getStore();
    const downloadPath2 = configStore.get("set.downloadPath") || electron.app.getPath("downloads");
    const apiPort = configStore.get("set.musicApiPort") || 30488;
    const nameFormat = configStore.get("set.downloadNameFormat") || "{songName} - {artistName}";
    let formattedFilename = filename;
    if (songInfo) {
      const artistName = songInfo.ar?.map((a) => a.name).join("、") || "未知艺术家";
      const songName = songInfo.name || filename;
      const albumName = songInfo.al?.name || "未知专辑";
      formattedFilename = nameFormat.replace(/\{songName\}/g, songName).replace(/\{artistName\}/g, artistName).replace(/\{albumName\}/g, albumName);
    }
    const sanitizedFilename = sanitizeFilename(formattedFilename);
    const tempDir = path__namespace.join(os__namespace.tmpdir(), "AlgerMusicPlayerTemp");
    if (!fs__namespace.existsSync(tempDir)) {
      fs__namespace.mkdirSync(tempDir, { recursive: true });
    }
    tempFilePath = path__namespace.join(tempDir, `${Date.now()}_${sanitizedFilename}.tmp`);
    const headResponse = await axios.head(url);
    const totalSize = parseInt(headResponse.headers["content-length"] || "0", 10);
    const response = await axios({
      url,
      method: "GET",
      responseType: "stream",
      timeout: 3e4,
      // 30秒超时
      httpAgent: new http__namespace.Agent({ keepAlive: true }),
      httpsAgent: new https__namespace.Agent({ keepAlive: true })
    });
    writer = fs__namespace.createWriteStream(tempFilePath);
    let downloadedSize = 0;
    response.data.on("data", (chunk) => {
      downloadedSize += chunk.length;
      const progress = Math.round(downloadedSize / totalSize * 100);
      event.reply("music-download-progress", {
        filename,
        progress,
        loaded: downloadedSize,
        total: totalSize,
        path: tempFilePath,
        status: progress === 100 ? "completed" : "downloading",
        songInfo: songInfo || {
          name: filename,
          ar: [{ name: "本地音乐" }],
          picUrl: "/images/default_cover.png"
        }
      });
    });
    await new Promise((resolve, reject) => {
      writer.on("finish", () => resolve(void 0));
      writer.on("error", (error) => reject(error));
      response.data.pipe(writer);
    });
    const stats = fs__namespace.statSync(tempFilePath);
    if (stats.size !== totalSize) {
      throw new Error("文件下载不完整");
    }
    let fileExtension = "";
    try {
      const fileType$1 = await fileType.fileTypeFromFile(tempFilePath);
      if (fileType$1 && fileType$1.ext) {
        fileExtension = `.${fileType$1.ext}`;
        console.log(`文件类型检测结果: ${fileType$1.mime}, 扩展名: ${fileExtension}`);
      } else {
        const metadata = await mm__namespace.parseFile(tempFilePath);
        if (metadata && metadata.format) {
          const formatInfo = metadata.format;
          const container = formatInfo.container || "";
          const codec = formatInfo.codec || "";
          const formatMap = {
            mp3: ["MPEG", "MP3", "mp3"],
            aac: ["AAC"],
            flac: ["FLAC"],
            ogg: ["Ogg", "Vorbis"],
            wav: ["WAV", "PCM"],
            m4a: ["M4A", "MP4"]
          };
          const format = Object.entries(formatMap).find(
            ([_, keywords]) => keywords.some((keyword) => container.includes(keyword) || codec.includes(keyword))
          );
          fileExtension = format ? `.${format[0]}` : ".mp3";
          console.log(
            `music-metadata检测结果: 容器:${container}, 编码:${codec}, 扩展名: ${fileExtension}`
          );
        } else {
          fileExtension = type ? `.${type}` : ".mp3";
          console.log(`无法检测文件类型，使用默认扩展名: ${fileExtension}`);
        }
      }
    } catch (err) {
      console.error("检测文件类型失败:", err);
      fileExtension = type ? `.${type}` : ".mp3";
    }
    const filePath = path__namespace.join(downloadPath2, `${sanitizedFilename}${fileExtension}`);
    finalFilePath = filePath;
    let counter = 1;
    while (fs__namespace.existsSync(finalFilePath)) {
      const ext = path__namespace.extname(filePath);
      const nameWithoutExt = filePath.slice(0, -ext.length);
      finalFilePath = `${nameWithoutExt} (${counter})${ext}`;
      counter++;
    }
    fs__namespace.copyFileSync(tempFilePath, finalFilePath);
    fs__namespace.unlinkSync(tempFilePath);
    let lyricData = null;
    let lyricsContent = "";
    try {
      if (songInfo?.id) {
        const lyricsResponse = await axios.get(
          `http://localhost:${apiPort}/lyric?id=${songInfo.id}`
        );
        if (lyricsResponse.data && (lyricsResponse.data.lrc || lyricsResponse.data.tlyric)) {
          lyricData = lyricsResponse.data;
          if (lyricsResponse.data.lrc && lyricsResponse.data.lrc.lyric) {
            lyricsContent = lyricsResponse.data.lrc.lyric;
            if (lyricsResponse.data.tlyric && lyricsResponse.data.tlyric.lyric) {
              const originalLyrics = parseLyrics(lyricsResponse.data.lrc.lyric);
              const translatedLyrics = parseLyrics(lyricsResponse.data.tlyric.lyric);
              const mergedLyrics = mergeLyrics(originalLyrics, translatedLyrics);
              lyricsContent = mergedLyrics;
            }
          }
          console.log("歌词已准备好，将写入元数据");
        }
      }
    } catch (lyricError) {
      console.error("下载歌词失败:", lyricError);
    }
    let coverImageBuffer = null;
    try {
      if (songInfo?.picUrl || songInfo?.al?.picUrl) {
        const picUrl = songInfo.picUrl || songInfo.al?.picUrl;
        if (picUrl && picUrl !== "/images/default_cover.png") {
          if (picUrl.startsWith("data:")) {
            const base64Match = picUrl.match(/^data:[^;]+;base64,(.+)$/);
            if (base64Match) {
              coverImageBuffer = Buffer.from(base64Match[1], "base64");
              console.log("从 base64 Data URL 提取封面");
            }
          } else {
            const coverResponse = await axios({
              url: picUrl.replace("http://", "https://"),
              method: "GET",
              responseType: "arraybuffer",
              timeout: 1e4
            });
            const originalCoverBuffer = Buffer.from(coverResponse.data);
            const TWO_MB = 2 * 1024 * 1024;
            if (originalCoverBuffer.length > TWO_MB) {
              const originalSizeMB = (originalCoverBuffer.length / (1024 * 1024)).toFixed(2);
              console.log(`封面图大于2MB (${originalSizeMB} MB)，开始压缩...`);
              try {
                const image = electron.nativeImage.createFromBuffer(originalCoverBuffer);
                const size = image.getSize();
                const maxSize = 1600;
                let newWidth = size.width;
                let newHeight = size.height;
                if (size.width > maxSize || size.height > maxSize) {
                  const ratio = Math.min(maxSize / size.width, maxSize / size.height);
                  newWidth = Math.round(size.width * ratio);
                  newHeight = Math.round(size.height * ratio);
                }
                const resizedImage = image.resize({
                  width: newWidth,
                  height: newHeight,
                  quality: "good"
                });
                coverImageBuffer = resizedImage.toJPEG(80);
                const compressedSizeMB = (coverImageBuffer.length / (1024 * 1024)).toFixed(2);
                console.log(`封面图压缩完成，新大小: ${compressedSizeMB} MB`);
              } catch (compressionError) {
                console.error("封面图压缩失败，将使用原图:", compressionError);
                coverImageBuffer = originalCoverBuffer;
              }
            } else {
              coverImageBuffer = originalCoverBuffer;
            }
          }
          console.log("封面已准备好，将写入元数据");
        }
      }
    } catch (coverError) {
      console.error("下载封面失败:", coverError);
    }
    const fileFormat = fileExtension.toLowerCase();
    const artistNames = (songInfo?.ar || songInfo?.song?.artists)?.map((a) => a.name).join("、") || "未知艺术家";
    if ([".mp3"].includes(fileFormat)) {
      try {
        NodeID3__namespace.removeTags(finalFilePath);
        const tags = {
          title: songInfo?.name,
          artist: artistNames,
          TPE1: artistNames,
          TPE2: artistNames,
          album: songInfo?.al?.name || songInfo?.song?.album?.name || songInfo?.name || filename,
          APIC: {
            // 专辑封面
            imageBuffer: coverImageBuffer,
            type: {
              id: 3,
              name: "front cover"
            },
            description: "Album cover",
            mime: "image/jpeg"
          },
          USLT: {
            // 歌词
            language: "chi",
            description: "Lyrics",
            text: lyricsContent || ""
          },
          trackNumber: songInfo?.no || void 0,
          year: songInfo?.publishTime ? new Date(songInfo.publishTime).getFullYear().toString() : void 0
        };
        const success = NodeID3__namespace.write(tags, finalFilePath);
        if (!success) {
          console.error("Failed to write ID3 tags");
        } else {
          console.log("ID3 tags written successfully");
        }
      } catch (err) {
        console.error("Error writing ID3 tags:", err);
      }
    } else if ([".flac"].includes(fileFormat)) {
      try {
        const tagMap = {
          TITLE: songInfo?.name,
          ARTIST: artistNames,
          ALBUM: songInfo?.al?.name || songInfo?.song?.album?.name || songInfo?.name || filename,
          LYRICS: lyricsContent || "",
          TRACKNUMBER: songInfo?.no ? String(songInfo.no) : "",
          DATE: songInfo?.publishTime ? new Date(songInfo.publishTime).getFullYear().toString() : ""
        };
        await flacTagger.writeFlacTags(
          {
            tagMap,
            picture: coverImageBuffer ? {
              buffer: coverImageBuffer,
              mime: "image/jpeg"
            } : void 0
          },
          finalFilePath
        );
        console.log("FLAC tags written successfully");
      } catch (err) {
        console.error("Error writing FLAC tags:", err);
      }
    }
    if (lyricsContent && configStore.get("set.downloadSaveLyric")) {
      try {
        const lrcFilePath = finalFilePath.replace(/\.[^.]+$/, ".lrc");
        await fs__namespace.promises.writeFile(lrcFilePath, lyricsContent, "utf-8");
        console.log("歌词文件已保存:", lrcFilePath);
      } catch (lrcError) {
        console.error("保存歌词文件失败:", lrcError);
      }
    }
    try {
      const songInfos = configStore.get("downloadedSongs", {});
      const defaultInfo = {
        name: filename,
        ar: [{ name: "本地音乐" }],
        picUrl: "/images/default_cover.png"
      };
      const newSongInfo = {
        id: songInfo?.id || 0,
        name: songInfo?.name || filename,
        filename,
        picUrl: songInfo?.picUrl || songInfo?.al?.picUrl || defaultInfo.picUrl,
        ar: songInfo?.ar || defaultInfo.ar,
        al: songInfo?.al || {
          picUrl: songInfo?.picUrl || defaultInfo.picUrl,
          name: songInfo?.name || filename
        },
        size: totalSize,
        path: finalFilePath,
        downloadTime: Date.now(),
        type: fileExtension.substring(1),
        // 去掉前面的点号，只保留扩展名
        lyric: lyricData
      };
      songInfos[finalFilePath] = newSongInfo;
      configStore.set("downloadedSongs", songInfos);
      const history2 = downloadStore.get("history", []);
      history2.unshift(newSongInfo);
      downloadStore.set("history", history2);
      const notificationId = `download-${finalFilePath}`;
      if (!sentNotifications.has(notificationId)) {
        sentNotifications.set(notificationId, true);
        try {
          const artistNames2 = (songInfo?.ar || songInfo?.song?.artists)?.map((a) => a.name).join("、") || "未知艺术家";
          const notification = new electron.Notification({
            title: "下载完成",
            body: `${songInfo?.name || filename} - ${artistNames2}`,
            silent: false
          });
          notification.on("click", () => {
            electron.shell.showItemInFolder(finalFilePath);
          });
          notification.show();
          setTimeout(() => {
            sentNotifications.delete(notificationId);
          }, 6e4);
        } catch (notifyError) {
          console.error("发送通知失败:", notifyError);
        }
      }
      event.reply("music-download-complete", {
        success: true,
        path: finalFilePath,
        filename,
        size: totalSize,
        songInfo: newSongInfo
      });
    } catch (error) {
      console.error("Error saving download info:", error);
      throw new Error("保存下载信息失败");
    }
  } catch (error) {
    console.error("Download error:", error);
    if (writer) {
      writer.end();
    }
    if (tempFilePath && fs__namespace.existsSync(tempFilePath)) {
      try {
        fs__namespace.unlinkSync(tempFilePath);
      } catch (e) {
        console.error("Failed to delete temporary file:", e);
      }
    }
    if (finalFilePath && fs__namespace.existsSync(finalFilePath)) {
      try {
        fs__namespace.unlinkSync(finalFilePath);
      } catch (e) {
        console.error("Failed to delete incomplete download:", e);
      }
    }
    event.reply("music-download-complete", {
      success: false,
      error: error.message || "下载失败",
      filename
    });
  }
}
function parseLyrics(lyricsText) {
  const lyricMap = /* @__PURE__ */ new Map();
  const lines = lyricsText.split("\n");
  for (const line of lines) {
    const timeTagMatches = line.match(/\[\d{2}:\d{2}(\.\d{1,3})?\]/g);
    if (!timeTagMatches) continue;
    const content = line.replace(/\[\d{2}:\d{2}(\.\d{1,3})?\]/g, "").trim();
    if (!content) continue;
    for (const timeTag of timeTagMatches) {
      lyricMap.set(timeTag, content);
    }
  }
  return lyricMap;
}
function mergeLyrics(originalLyrics, translatedLyrics) {
  const mergedLines = [];
  for (const [timeTag, originalContent] of originalLyrics.entries()) {
    const translatedContent = translatedLyrics.get(timeTag);
    mergedLines.push(`${timeTag}${originalContent}`);
    if (translatedContent) {
      mergedLines.push(`${timeTag}${translatedContent}`);
    }
  }
  mergedLines.sort((a, b) => {
    const timeA = a.match(/\[\d{2}:\d{2}(\.\d{1,3})?\]/)?.[0] || "";
    const timeB = b.match(/\[\d{2}:\d{2}(\.\d{1,3})?\]/)?.[0] || "";
    return timeA.localeCompare(timeB);
  });
  return mergedLines.join("\n");
}
function cleanFontName(fontName) {
  return fontName.trim().replace(/^["']|["']$/g, "").replace(/\s+/g, " ");
}
async function getSystemFonts() {
  try {
    const fonts = await fontList.getFonts();
    const cleanedFonts = [...new Set(fonts.map(cleanFontName))];
    return ["system-ui", ...cleanedFonts].sort();
  } catch (error) {
    console.error("获取系统字体失败:", error);
    return ["system-ui"];
  }
}
function initializeFonts() {
  electron.ipcMain.handle("get-system-fonts", async () => {
    return await getSystemFonts();
  });
}
const SUPPORTED_AUDIO_FORMATS = [".mp3", ".flac", ".wav", ".ogg", ".m4a", ".aac", ".mp4"];
const METADATA_PARSE_CONCURRENCY = Math.min(8, Math.max(2, os__namespace.cpus().length));
const MAX_COVER_BYTES = 1024 * 1024;
function isSupportedFormat(ext) {
  return SUPPORTED_AUDIO_FORMATS.includes(ext.toLowerCase());
}
function extractTitleFromFilename(filePath) {
  const basename = path__namespace.basename(filePath);
  const dotIndex = basename.lastIndexOf(".");
  if (dotIndex > 0) {
    return basename.slice(0, dotIndex);
  }
  return basename;
}
function extractCoverAsDataUrl(picture) {
  if (!picture) {
    return null;
  }
  try {
    if (picture.data.length > MAX_COVER_BYTES) {
      return null;
    }
    const mime = picture.format ?? "image/jpeg";
    const base64 = Buffer.from(picture.data).toString("base64");
    return `data:${mime};base64,${base64}`;
  } catch (error) {
    console.error("封面提取失败:", error);
    return null;
  }
}
function extractLyrics(lyrics) {
  if (!lyrics || lyrics.length === 0) {
    return null;
  }
  try {
    const firstLyric = lyrics[0];
    return firstLyric?.text ?? null;
  } catch (error) {
    console.error("歌词提取失败:", error);
    return null;
  }
}
async function scanMusicFiles(folderPath) {
  const results = [];
  if (!fs__namespace.existsSync(folderPath)) {
    throw new Error(`文件夹不存在: ${folderPath}`);
  }
  const stat = await fs__namespace.promises.stat(folderPath);
  if (!stat.isDirectory()) {
    throw new Error(`路径不是文件夹: ${folderPath}`);
  }
  async function walkDirectory(dirPath) {
    try {
      const entries = await fs__namespace.promises.readdir(dirPath, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path__namespace.join(dirPath, entry.name);
        if (entry.isDirectory()) {
          await walkDirectory(fullPath);
        } else if (entry.isFile()) {
          const ext = path__namespace.extname(entry.name);
          if (isSupportedFormat(ext)) {
            results.push(fullPath);
          }
        }
      }
    } catch (error) {
      console.error(`扫描目录失败: ${dirPath}`, error);
    }
  }
  await walkDirectory(folderPath);
  return results;
}
async function scanMusicFilesWithStats(folderPath) {
  const results = [];
  if (!fs__namespace.existsSync(folderPath)) {
    throw new Error(`文件夹不存在: ${folderPath}`);
  }
  const stat = await fs__namespace.promises.stat(folderPath);
  if (!stat.isDirectory()) {
    throw new Error(`路径不是文件夹: ${folderPath}`);
  }
  async function walkDirectory(dirPath) {
    try {
      const entries = await fs__namespace.promises.readdir(dirPath, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path__namespace.join(dirPath, entry.name);
        if (entry.isDirectory()) {
          await walkDirectory(fullPath);
        } else if (entry.isFile()) {
          const ext = path__namespace.extname(entry.name);
          if (!isSupportedFormat(ext)) {
            continue;
          }
          try {
            const fileStat = await fs__namespace.promises.stat(fullPath);
            results.push({
              path: fullPath,
              modifiedTime: fileStat.mtimeMs
            });
          } catch (error) {
            console.error(`读取文件信息失败: ${fullPath}`, error);
          }
        }
      }
    } catch (error) {
      console.error(`扫描目录失败: ${dirPath}`, error);
    }
  }
  await walkDirectory(folderPath);
  return results;
}
async function parseMetadata(filePath) {
  let fileSize = 0;
  let modifiedTime = 0;
  try {
    const stat = await fs__namespace.promises.stat(filePath);
    fileSize = stat.size;
    modifiedTime = stat.mtimeMs;
  } catch (error) {
    console.error(`获取文件信息失败: ${filePath}`, error);
  }
  const fallback = {
    filePath,
    title: extractTitleFromFilename(filePath),
    artist: "未知艺术家",
    album: "未知专辑",
    duration: 0,
    cover: null,
    lyrics: null,
    fileSize,
    modifiedTime
  };
  try {
    const metadata = await mm__namespace.parseFile(filePath);
    const { common: common2, format } = metadata;
    return {
      filePath,
      title: common2.title || fallback.title,
      artist: common2.artist || fallback.artist,
      album: common2.album || fallback.album,
      duration: format.duration ? Math.round(format.duration * 1e3) : 0,
      cover: extractCoverAsDataUrl(common2.picture?.[0]),
      lyrics: extractLyrics(common2.lyrics),
      fileSize,
      modifiedTime
    };
  } catch (error) {
    console.error(`元数据解析失败，使用 fallback: ${filePath}`, error);
    return fallback;
  }
}
async function batchParseMetadata(filePaths) {
  if (filePaths.length === 0) {
    return [];
  }
  const results = new Array(filePaths.length);
  const workerCount = Math.min(METADATA_PARSE_CONCURRENCY, filePaths.length);
  let index = 0;
  const workers = Array.from({ length: workerCount }, async () => {
    while (index < filePaths.length) {
      const current = index;
      index += 1;
      results[current] = await parseMetadata(filePaths[current]);
    }
  });
  await Promise.all(workers);
  return results;
}
function initializeLocalMusicScanner() {
  electron.ipcMain.handle("scan-local-music", async (_, folderPath) => {
    try {
      const files = await scanMusicFiles(folderPath);
      return { files, count: files.length };
    } catch (error) {
      console.error("扫描本地音乐失败:", error);
      return { error: error.message || "扫描失败" };
    }
  });
  electron.ipcMain.handle("scan-local-music-with-stats", async (_, folderPath) => {
    try {
      const files = await scanMusicFilesWithStats(folderPath);
      return { files, count: files.length };
    } catch (error) {
      console.error("扫描本地音乐(含文件信息)失败:", error);
      return { error: error.message || "扫描失败" };
    }
  });
  electron.ipcMain.handle("parse-local-music-metadata", async (_, filePaths) => {
    try {
      const metadataList = await batchParseMetadata(filePaths);
      return metadataList;
    } catch (error) {
      console.error("解析本地音乐元数据失败:", error);
      return [];
    }
  });
}
let loginWindow = null;
const loginUrl = "https://music.163.com/#/login/";
const loginTitle = mainI18n.global.t("login.qrTitle");
const openLoginWindow = async (mainWin) => {
  let loginTimer;
  if (loginWindow && !loginWindow.isDestroyed()) {
    loginWindow.focus();
    return;
  }
  const loginSession = electron.session.fromPartition("persist:login");
  await loginSession.clearStorageData({
    storages: ["cookies", "localstorage"]
  });
  loginWindow = new electron.BrowserWindow({
    parent: mainWin,
    title: loginTitle,
    width: 1280,
    height: 800,
    center: true,
    autoHideMenuBar: true,
    webPreferences: {
      session: loginSession,
      sandbox: false,
      webSecurity: false,
      preload: path.join(__dirname, "../../preload/index.js")
    }
  });
  loginWindow.loadURL(loginUrl);
  loginWindow.webContents.setWindowOpenHandler(() => {
    return { action: "deny" };
  });
  const checkLogin = async () => {
    try {
      if (!loginWindow || loginWindow.isDestroyed()) {
        if (loginTimer) clearInterval(loginTimer);
        return;
      }
      const MUSIC_U = await loginSession.cookies.get({
        name: "MUSIC_U"
      });
      if (MUSIC_U && MUSIC_U?.length > 0) {
        if (loginTimer) clearInterval(loginTimer);
        const value = `MUSIC_U=${MUSIC_U[0].value};`;
        mainWin?.webContents.send("send-cookies", value);
        loginWindow.destroy();
        loginWindow = null;
      }
    } catch (error) {
      console.error("检查登录状态失败:", error);
    }
  };
  loginWindow.webContents.once("did-finish-load", () => {
    loginWindow?.show();
    loginTimer = setInterval(checkLogin, 500);
    loginWindow?.on("closed", () => {
      if (loginTimer) clearInterval(loginTimer);
      loginWindow = null;
    });
  });
};
function initializeLoginWindow() {
  electron.ipcMain.on("open-login", (event) => {
    const mainWin = electron.BrowserWindow.fromWebContents(event.sender);
    if (mainWin) {
      openLoginWindow(mainWin);
    }
  });
}
const abortControllers = /* @__PURE__ */ new Map();
const initLxMusicHttp = () => {
  electron.ipcMain.handle(
    "lx-music-http-request",
    async (_, request) => {
      const { url, options, requestId } = request;
      const controller = new AbortController();
      abortControllers.set(requestId, controller);
      try {
        console.log(`[LxMusicHttp] 请求: ${options.method || "GET"} ${url}`);
        const fetchOptions = {
          method: options.method || "GET",
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            ...options.headers || {}
          },
          signal: controller.signal
        };
        if (options.body) {
          fetchOptions.body = options.body;
        } else if (options.form) {
          const formData = new URLSearchParams(options.form);
          fetchOptions.body = formData.toString();
          fetchOptions.headers = {
            ...fetchOptions.headers,
            "Content-Type": "application/x-www-form-urlencoded"
          };
        } else if (options.formData) {
          const FormData2 = (await import("form-data")).default;
          const formData = new FormData2();
          for (const [key, value] of Object.entries(options.formData)) {
            formData.append(key, value);
          }
          fetchOptions.body = formData;
        }
        const timeout = options.timeout || 3e4;
        const timeoutId = setTimeout(() => {
          console.warn(`[LxMusicHttp] 请求超时: ${url}`);
          controller.abort();
        }, timeout);
        const response = await fetch$1(url, fetchOptions);
        clearTimeout(timeoutId);
        console.log(`[LxMusicHttp] 响应: ${response.status} ${url}`);
        const rawBody = await response.text();
        let parsedBody = rawBody;
        const contentType = response.headers.get("content-type") || "";
        if (contentType.includes("application/json") || rawBody.startsWith("{") || rawBody.startsWith("[")) {
          try {
            parsedBody = JSON.parse(rawBody);
          } catch {
          }
        }
        const headers = {};
        response.headers.forEach((value, key) => {
          headers[key] = value;
        });
        const result = {
          statusCode: response.status,
          headers,
          body: parsedBody
        };
        return result;
      } catch (error) {
        console.error(`[LxMusicHttp] 请求失败: ${url}`, error.message);
        throw error;
      } finally {
        abortControllers.delete(requestId);
      }
    }
  );
  electron.ipcMain.handle("lx-music-http-cancel", (_, requestId) => {
    const controller = abortControllers.get(requestId);
    if (controller) {
      console.log(`[LxMusicHttp] 取消请求: ${requestId}`);
      controller.abort();
      abortControllers.delete(requestId);
    }
  });
  console.log("[LxMusicHttp] HTTP 请求处理已初始化");
};
function initializeOtherApi() {
  electron.ipcMain.handle("get-search-suggestions", async (_, keyword) => {
    if (!keyword || !keyword.trim()) {
      return [];
    }
    try {
      console.log(`[Main Process Proxy] Forwarding suggestion request for: ${keyword}`);
      const response = await axios.get("http://msearchcdn.kugou.com/new/app/i/search.php", {
        params: {
          cmd: 302,
          keyword
        },
        timeout: 5e3
      });
      return response.data;
    } catch (error) {
      console.error("[Main Process Proxy] Failed to fetch search suggestions:", error.message);
      return [];
    }
  });
}
const defaultRemoteControlConfig = {
  enabled: false,
  port: 31888,
  allowedIps: []
};
let app = null;
let server = null;
let mainWindowRef$1 = null;
let currentSong$1 = null;
let isPlaying$2 = false;
function getLocalIpAddresses() {
  const interfaces = os.networkInterfaces();
  const addresses = [];
  for (const key in interfaces) {
    const iface = interfaces[key];
    if (iface) {
      for (const alias of iface) {
        if (alias.family === "IPv4" && !alias.internal) {
          addresses.push(alias.address);
        }
      }
    }
  }
  return addresses;
}
function initializeRemoteControl(mainWindow2) {
  mainWindowRef$1 = mainWindow2;
  const store2 = getStore();
  let config = store2.get("remoteControl");
  if (!config) {
    config = defaultRemoteControlConfig;
    store2.set("remoteControl", config);
  }
  electron.ipcMain.on("update-current-song", (_, song) => {
    currentSong$1 = song;
  });
  electron.ipcMain.on("update-play-state", (_, playing) => {
    isPlaying$2 = playing;
  });
  electron.ipcMain.on("update-remote-control-config", (_, newConfig) => {
    if (server) {
      stopServer();
    }
    store2.set("remoteControl", newConfig);
    if (newConfig.enabled) {
      startServer(newConfig);
    }
  });
  electron.ipcMain.handle("get-remote-control-config", () => {
    const config2 = store2.get("remoteControl");
    return config2 || defaultRemoteControlConfig;
  });
  electron.ipcMain.handle("get-local-ip-addresses", () => {
    return getLocalIpAddresses();
  });
  if (config.enabled) {
    startServer(config);
  }
}
function startServer(config) {
  if (!mainWindowRef$1) {
    console.error("主窗口未初始化，无法启动远程控制服务");
    return;
  }
  app = express();
  app.use(cors());
  app.use(express.json());
  app.use((req, res, next) => {
    const clientIp = req.ip || req.socket.remoteAddress || "";
    const cleanIp = clientIp.replace(/^::ffff:/, "");
    console.log("config", config);
    if (config.allowedIps.length === 0 || config.allowedIps.includes(cleanIp)) {
      next();
    } else {
      res.status(403).json({ error: "未授权的IP地址" });
    }
  });
  setupRoutes(app);
  try {
    server = app.listen(config.port, () => {
      console.log(`远程控制服务已启动，监听端口: ${config.port}`);
    });
  } catch (error) {
    console.error("启动远程控制服务失败:", error);
  }
}
function stopServer() {
  if (server) {
    server.close();
    server = null;
    app = null;
    console.log("远程控制服务已停止");
  }
}
function setupRoutes(app2) {
  app2.get("/api/status", (_, res) => {
    res.json({
      isPlaying: isPlaying$2,
      currentSong: currentSong$1
    });
  });
  app2.post("/api/toggle-play", (_, res) => {
    if (!mainWindowRef$1) {
      return res.status(500).json({ error: "主窗口未初始化" });
    }
    mainWindowRef$1.webContents.send("global-shortcut", "togglePlay");
    res.json({ success: true, message: "已发送播放/暂停指令" });
  });
  app2.post("/api/prev", (_, res) => {
    if (!mainWindowRef$1) {
      return res.status(500).json({ error: "主窗口未初始化" });
    }
    mainWindowRef$1.webContents.send("global-shortcut", "prevPlay");
    res.json({ success: true, message: "已发送上一首指令" });
  });
  app2.post("/api/next", (_, res) => {
    if (!mainWindowRef$1) {
      return res.status(500).json({ error: "主窗口未初始化" });
    }
    mainWindowRef$1.webContents.send("global-shortcut", "nextPlay");
    res.json({ success: true, message: "已发送下一首指令" });
  });
  app2.post("/api/volume-up", (_, res) => {
    if (!mainWindowRef$1) {
      return res.status(500).json({ error: "主窗口未初始化" });
    }
    mainWindowRef$1.webContents.send("global-shortcut", "volumeUp");
    res.json({ success: true, message: "已发送音量加指令" });
  });
  app2.post("/api/volume-down", (_, res) => {
    if (!mainWindowRef$1) {
      return res.status(500).json({ error: "主窗口未初始化" });
    }
    mainWindowRef$1.webContents.send("global-shortcut", "volumeDown");
    res.json({ success: true, message: "已发送音量减指令" });
  });
  app2.post("/api/toggle-favorite", (_, res) => {
    if (!mainWindowRef$1) {
      return res.status(500).json({ error: "主窗口未初始化" });
    }
    mainWindowRef$1.webContents.send("global-shortcut", "toggleFavorite");
    res.json({ success: true, message: "已发送收藏/取消收藏指令" });
  });
  app2.get("/", (_, res) => {
    try {
      const resourcesPath = process.resourcesPath || "";
      const isDev = process.env.NODE_ENV === "development";
      const htmlPath = path.join(process.cwd(), "resources", "html", "remote-control.html");
      const finalPath = isDev ? htmlPath : path.join(resourcesPath, "html", "remote-control.html");
      if (fs.existsSync(finalPath)) {
        res.sendFile(finalPath);
      } else {
        res.status(404).send("远程控制界面文件未找到");
        console.error("远程控制界面文件不存在:", finalPath);
      }
    } catch (error) {
      console.error("加载远程控制界面失败:", error);
      res.status(500).send("加载远程控制界面失败");
    }
  });
}
let mainWindowRef = null;
let shortcutsEnabled = true;
let shortcutIpcReady = false;
const managedGlobalShortcuts = /* @__PURE__ */ new Map();
function currentPlatform() {
  if (process.platform === "darwin" || process.platform === "win32" || process.platform === "linux") {
    return process.platform;
  }
  return "linux";
}
function hasAvailableMainWindow() {
  return Boolean(mainWindowRef && !mainWindowRef.isDestroyed());
}
function isShortcutsConfigEqual(left, right) {
  return shortcutActionOrder.every((action) => {
    const leftConfig = left[action];
    const rightConfig = right[action];
    return leftConfig.key === rightConfig.key && leftConfig.enabled === rightConfig.enabled && leftConfig.scope === rightConfig.scope;
  });
}
function getStoredShortcuts() {
  const store2 = getStore();
  const rawShortcuts = store2.get("shortcuts");
  const normalizedShortcuts = normalizeShortcutsConfig(rawShortcuts);
  const serializedRaw = JSON.stringify(rawShortcuts ?? null);
  const serializedNormalized = JSON.stringify(normalizedShortcuts);
  if (serializedRaw !== serializedNormalized) {
    store2.set("shortcuts", normalizedShortcuts);
  }
  return normalizedShortcuts;
}
function persistShortcuts(shortcuts) {
  const store2 = getStore();
  const currentShortcuts = normalizeShortcutsConfig(store2.get("shortcuts"));
  if (!isShortcutsConfigEqual(currentShortcuts, shortcuts)) {
    store2.set("shortcuts", shortcuts);
  }
}
function emitShortcutsChanged(shortcuts, registration) {
  if (!hasAvailableMainWindow()) {
    return;
  }
  mainWindowRef.webContents.send("update-app-shortcuts", shortcuts);
  mainWindowRef.webContents.send("shortcuts-updated", shortcuts, registration);
}
function unregisterManagedGlobalShortcuts() {
  managedGlobalShortcuts.forEach((accelerator) => {
    try {
      electron.globalShortcut.unregister(accelerator);
    } catch (error) {
      console.error(`[Shortcuts] 注销快捷键失败: ${accelerator}`, error);
    }
  });
  managedGlobalShortcuts.clear();
}
function handleShortcutAction(action) {
  if (!hasAvailableMainWindow()) {
    return;
  }
  const mainWindow2 = mainWindowRef;
  if (action === "toggleWindow") {
    if (mainWindow2.isVisible() && mainWindow2.isFocused()) {
      mainWindow2.hide();
      return;
    }
    if (mainWindow2.isMinimized()) {
      mainWindow2.restore();
    }
    mainWindow2.show();
    mainWindow2.focus();
    return;
  }
  mainWindow2.webContents.send("global-shortcut", action);
}
function registerManagedGlobalShortcuts(shortcuts) {
  unregisterManagedGlobalShortcuts();
  const failed = [];
  if (!shortcutsEnabled) {
    return {
      success: true,
      failed
    };
  }
  shortcutActionOrder.forEach((action) => {
    const config = shortcuts[action];
    if (!config.enabled || config.scope !== "global") {
      return;
    }
    const accelerator = normalizeShortcutAccelerator(config.key);
    if (!accelerator || isModifierOnlyShortcut(accelerator)) {
      failed.push({
        action,
        key: config.key,
        reason: "invalid"
      });
      return;
    }
    try {
      const registered = electron.globalShortcut.register(accelerator, () => {
        handleShortcutAction(action);
      });
      if (!registered) {
        failed.push({
          action,
          key: accelerator,
          reason: "occupied"
        });
        return;
      }
      managedGlobalShortcuts.set(action, accelerator);
    } catch (error) {
      console.error(`[Shortcuts] 注册快捷键失败: ${accelerator}`, error);
      failed.push({
        action,
        key: accelerator,
        reason: "invalid"
      });
    }
  });
  return {
    success: failed.length === 0,
    failed
  };
}
function validateShortcuts(rawShortcuts) {
  const shortcuts = normalizeShortcutsConfig(rawShortcuts);
  const issues = [];
  const issueKeys = /* @__PURE__ */ new Set();
  const rawShortcutMap = rawShortcuts && typeof rawShortcuts === "object" ? rawShortcuts : {};
  const pushIssue = (issue) => {
    const issueKey = `${issue.reason}:${issue.action}:${issue.scope}:${issue.key}:${issue.conflictWith ?? ""}`;
    if (issueKeys.has(issueKey)) {
      return;
    }
    issueKeys.add(issueKey);
    issues.push(issue);
  };
  shortcutActionOrder.forEach((action) => {
    const rawActionConfig = rawShortcutMap[action];
    if (!rawActionConfig) {
      return;
    }
    const rawKey = typeof rawActionConfig === "string" ? rawActionConfig : typeof rawActionConfig === "object" && rawActionConfig !== null ? rawActionConfig.key : null;
    if (typeof rawKey !== "string") {
      return;
    }
    const normalizedKey = normalizeShortcutAccelerator(rawKey);
    if (!normalizedKey || isModifierOnlyShortcut(rawKey)) {
      pushIssue({
        action,
        key: rawKey,
        scope: shortcuts[action].scope,
        reason: "invalid"
      });
    }
  });
  const conflicts = getShortcutConflicts(shortcuts);
  conflicts.forEach((conflict) => {
    conflict.actions.forEach((action, index) => {
      const conflictWith = conflict.actions[(index + 1) % conflict.actions.length];
      pushIssue({
        action,
        key: conflict.key,
        scope: conflict.scope,
        reason: "conflict",
        conflictWith
      });
    });
  });
  const reservedAccelerators = new Set(getReservedAccelerators(currentPlatform()));
  shortcutActionOrder.forEach((action) => {
    const config = shortcuts[action];
    if (!config.enabled || config.scope !== "global") {
      return;
    }
    const accelerator = normalizeShortcutAccelerator(config.key);
    if (accelerator && reservedAccelerators.has(accelerator)) {
      pushIssue({
        action,
        key: accelerator,
        scope: config.scope,
        reason: "reserved"
      });
    }
  });
  return {
    shortcuts,
    hasBlockingIssue: issues.length > 0,
    issues
  };
}
function applyShortcuts(shortcuts) {
  const registration = registerManagedGlobalShortcuts(shortcuts);
  emitShortcutsChanged(shortcuts, registration);
  return registration;
}
function saveShortcuts(rawShortcuts) {
  const validation = validateShortcuts(rawShortcuts);
  if (validation.hasBlockingIssue) {
    return {
      ok: false,
      validation,
      registration: {
        success: false,
        failed: []
      }
    };
  }
  persistShortcuts(validation.shortcuts);
  const registration = applyShortcuts(validation.shortcuts);
  return {
    ok: true,
    validation,
    registration
  };
}
function setupShortcutIpcHandlers() {
  if (shortcutIpcReady) {
    return;
  }
  shortcutIpcReady = true;
  electron.ipcMain.on("get-platform", (event) => {
    event.returnValue = process.platform;
  });
  electron.ipcMain.on("disable-shortcuts", () => {
    shortcutsEnabled = false;
    unregisterManagedGlobalShortcuts();
  });
  electron.ipcMain.on("enable-shortcuts", () => {
    shortcutsEnabled = true;
    const shortcuts = getStoredShortcuts();
    applyShortcuts(shortcuts);
  });
  electron.ipcMain.on("update-shortcuts", (_, shortcutsConfig) => {
    saveShortcuts(shortcutsConfig);
  });
  electron.ipcMain.handle("shortcuts:get-config", () => {
    return getStoredShortcuts();
  });
  electron.ipcMain.handle("shortcuts:validate", (_, shortcutsConfig) => {
    return validateShortcuts(shortcutsConfig);
  });
  electron.ipcMain.handle("shortcuts:save", (_, shortcutsConfig) => {
    return saveShortcuts(shortcutsConfig);
  });
}
function initializeShortcuts(mainWindow2) {
  mainWindowRef = mainWindow2;
  setupShortcutIpcHandlers();
  const shortcuts = getStoredShortcuts();
  applyShortcuts(shortcuts);
}
let tray = null;
let playPauseTray = null;
let prevTray = null;
let nextTray = null;
let songTitleTray = null;
let isPlaying$1 = false;
let currentSong = null;
const LANGUAGES = getLanguageOptions();
function updatePlayState(playing) {
  isPlaying$1 = playing;
  if (tray) {
    updateTrayMenu(electron.BrowserWindow.getAllWindows()[0]);
  }
  updateStatusBarTray();
}
function getArtistString(song) {
  if (!song || !song.song || !song.song.artists) return "";
  return song.song.artists.map((item) => item.name).join(" / ");
}
function getSongTitle(song) {
  if (!song) return "未播放";
  const artistStr = getArtistString(song);
  return artistStr ? `${song.name} - ${artistStr}` : song.name;
}
function getTruncatedSongTitle(song, maxLength = 14) {
  const fullTitle = getSongTitle(song);
  if (fullTitle.length <= maxLength) return fullTitle;
  return fullTitle.slice(0, maxLength) + "...";
}
function updateCurrentSong(song) {
  currentSong = song;
  if (tray) {
    updateTrayMenu(electron.BrowserWindow.getAllWindows()[0]);
  }
  updateStatusBarTray();
}
function getProperIconSize() {
  const height = 18;
  const width = 18;
  return { width, height };
}
function updateStatusBarTray() {
  if (process.platform !== "darwin") return;
  const iconSize = getProperIconSize();
  if (songTitleTray) {
    if (currentSong) {
      const songName = currentSong.name.slice(0, 10);
      let title = songName;
      const artistStr = getArtistString(currentSong);
      if (artistStr) {
        title = `${songName} - ${artistStr.slice(0, 6)}${artistStr.length > 6 ? ".." : ""}`;
      }
      songTitleTray.setTitle(title, {
        fontType: "monospacedDigit"
        // 使用等宽字体以确保更好的可读性
      });
      const fullTitle = getSongTitle(currentSong);
      songTitleTray.setToolTip(fullTitle);
      console.log("更新状态栏歌曲显示:", title, "完整信息:", fullTitle);
    } else {
      songTitleTray.setTitle("未播放", {
        fontType: "monospacedDigit"
      });
      songTitleTray.setToolTip("未播放");
      console.log("更新状态栏歌曲显示: 未播放");
    }
  }
  if (playPauseTray) {
    const iconPath2 = path.join(
      electron.app.getAppPath(),
      "resources/icons",
      isPlaying$1 ? "pause.png" : "play.png"
    );
    const icon2 = electron.nativeImage.createFromPath(iconPath2).resize(iconSize);
    icon2.setTemplateImage(true);
    playPauseTray.setImage(icon2);
    playPauseTray.setToolTip(
      isPlaying$1 ? mainI18n.global.t("common.tray.pause") : mainI18n.global.t("common.tray.play")
    );
  }
}
function updateTrayMenu(mainWindow2) {
  if (!tray) return;
  if (process.platform === "darwin") {
    const menu = new electron.Menu();
    if (currentSong) {
      menu.append(
        new electron.MenuItem({
          label: getTruncatedSongTitle(currentSong),
          enabled: false,
          type: "normal"
        })
      );
      menu.append(new electron.MenuItem({ type: "separator" }));
    }
    menu.append(
      new electron.MenuItem({
        label: mainI18n.global.t("common.tray.prev"),
        type: "normal",
        click: () => {
          mainWindow2.webContents.send("global-shortcut", "prevPlay");
        }
      })
    );
    menu.append(
      new electron.MenuItem({
        label: mainI18n.global.t(isPlaying$1 ? "common.tray.pause" : "common.tray.play"),
        type: "normal",
        click: () => {
          mainWindow2.webContents.send("global-shortcut", "togglePlay");
        }
      })
    );
    menu.append(
      new electron.MenuItem({
        label: mainI18n.global.t("common.tray.favorite"),
        type: "normal",
        click: () => {
          console.log("[Tray] 发送收藏命令 - macOS菜单");
          mainWindow2.webContents.send("global-shortcut", "toggleFavorite");
        }
      })
    );
    menu.append(
      new electron.MenuItem({
        label: mainI18n.global.t("common.tray.next"),
        type: "normal",
        click: () => {
          mainWindow2.webContents.send("global-shortcut", "nextPlay");
        }
      })
    );
    menu.append(new electron.MenuItem({ type: "separator" }));
    menu.append(
      new electron.MenuItem({
        label: mainI18n.global.t("common.tray.show"),
        type: "normal",
        click: () => {
          mainWindow2.show();
        }
      })
    );
    const languageSubmenu = electron.Menu.buildFromTemplate(
      LANGUAGES.map(({ label, value }) => ({
        label,
        type: "radio",
        checked: mainI18n.global.locale === value,
        click: () => {
          mainI18n.global.locale = value;
          updateTrayMenu(mainWindow2);
          mainWindow2.webContents.send("language-changed", value);
        }
      }))
    );
    menu.append(
      new electron.MenuItem({
        label: mainI18n.global.t("common.language"),
        type: "submenu",
        submenu: languageSubmenu
      })
    );
    menu.append(
      new electron.MenuItem({
        label: mainI18n.global.t("common.tray.quit"),
        type: "normal",
        click: () => {
          electron.app.quit();
        }
      })
    );
    tray.setContextMenu(menu);
  } else {
    const menuTemplate = [
      // 当前播放的音乐信息
      ...currentSong ? [
        {
          label: getTruncatedSongTitle(currentSong),
          enabled: false,
          type: "normal"
        },
        { type: "separator" }
      ] : [],
      {
        label: mainI18n.global.t("common.tray.show"),
        type: "normal",
        click: () => {
          mainWindow2.show();
        }
      },
      {
        label: mainI18n.global.t("common.tray.favorite"),
        type: "normal",
        click: () => {
          console.log("[Tray] 发送收藏命令 - Windows/Linux菜单");
          mainWindow2.webContents.send("global-shortcut", "toggleFavorite");
        }
      },
      { type: "separator" },
      {
        label: mainI18n.global.t("common.tray.prev"),
        type: "normal",
        click: () => {
          mainWindow2.webContents.send("global-shortcut", "prevPlay");
        }
      },
      {
        label: mainI18n.global.t(isPlaying$1 ? "common.tray.pause" : "common.tray.play"),
        type: "normal",
        click: () => {
          mainWindow2.webContents.send("global-shortcut", "togglePlay");
        }
      },
      {
        label: mainI18n.global.t("common.tray.next"),
        type: "normal",
        click: () => {
          mainWindow2.webContents.send("global-shortcut", "nextPlay");
        }
      },
      { type: "separator" },
      {
        label: mainI18n.global.t("common.language"),
        type: "submenu",
        submenu: LANGUAGES.map(({ label, value }) => ({
          label,
          type: "radio",
          checked: mainI18n.global.locale === value,
          click: () => {
            mainI18n.global.locale = value;
            updateTrayMenu(mainWindow2);
            mainWindow2.webContents.send("language-changed", value);
          }
        }))
      },
      { type: "separator" },
      {
        label: mainI18n.global.t("common.tray.quit"),
        type: "normal",
        click: () => {
          electron.app.quit();
        }
      }
    ];
    const contextMenu = electron.Menu.buildFromTemplate(menuTemplate);
    tray.setContextMenu(contextMenu);
  }
}
function initializeStatusBarTray(mainWindow2) {
  const store2 = getStore();
  if (process.platform !== "darwin" || !store2.get("set.showTopAction")) return;
  const iconSize = getProperIconSize();
  const nextIcon = electron.nativeImage.createFromPath(path.join(electron.app.getAppPath(), "resources/icons", "next.png")).resize(iconSize);
  nextIcon.setTemplateImage(true);
  nextTray = new electron.Tray(nextIcon);
  nextTray.setToolTip(mainI18n.global.t("common.tray.next"));
  nextTray.on("click", () => {
    mainWindow2.webContents.send("global-shortcut", "nextPlay");
  });
  const playPauseIcon = electron.nativeImage.createFromPath(path.join(electron.app.getAppPath(), "resources/icons", isPlaying$1 ? "pause.png" : "play.png")).resize(iconSize);
  playPauseIcon.setTemplateImage(true);
  playPauseTray = new electron.Tray(playPauseIcon);
  playPauseTray.setToolTip(
    isPlaying$1 ? mainI18n.global.t("common.tray.pause") : mainI18n.global.t("common.tray.play")
  );
  playPauseTray.on("click", () => {
    mainWindow2.webContents.send("global-shortcut", "togglePlay");
  });
  const prevIcon = electron.nativeImage.createFromPath(path.join(electron.app.getAppPath(), "resources/icons", "prev.png")).resize(iconSize);
  prevIcon.setTemplateImage(true);
  prevTray = new electron.Tray(prevIcon);
  prevTray.setToolTip(mainI18n.global.t("common.tray.prev"));
  prevTray.on("click", () => {
    mainWindow2.webContents.send("global-shortcut", "prevPlay");
  });
  const titleIcon = electron.nativeImage.createFromPath(path.join(electron.app.getAppPath(), "resources/icons", "note.png")).resize({ width: 16, height: 16 });
  titleIcon.setTemplateImage(true);
  songTitleTray = new electron.Tray(titleIcon);
  const initialText = getSongTitle(currentSong);
  songTitleTray.setTitle(initialText, {
    fontType: "monospacedDigit"
    // 使用等宽字体以确保更好的可读性
  });
  songTitleTray.setToolTip(initialText);
  songTitleTray.on("click", () => {
    mainWindow2.show();
  });
  updateStatusBarTray();
  console.log("状态栏初始化完成，歌曲显示标题:", initialText);
}
function initializeTray(iconPath2, mainWindow2) {
  const iconSize = process.platform === "darwin" ? 18 : 16;
  const iconFile = process.platform === "darwin" ? "icon_16x16.png" : "icon_16x16.png";
  const trayIcon = electron.nativeImage.createFromPath(path.join(iconPath2, iconFile)).resize({ width: iconSize, height: iconSize });
  tray = new electron.Tray(trayIcon);
  tray.setToolTip("Alger Music Player");
  updateTrayMenu(mainWindow2);
  initializeStatusBarTray(mainWindow2);
  if (process.platform === "darwin") {
    tray.on("click", () => {
      if (tray) {
        tray.popUpContextMenu();
      }
    });
  } else {
    tray.on("click", () => {
      if (mainWindow2.isVisible()) {
        mainWindow2.hide();
      } else {
        mainWindow2.show();
      }
    });
  }
  return tray;
}
const APP_UPDATE_STATUS = {
  idle: "idle",
  checking: "checking",
  available: "available",
  notAvailable: "not-available",
  downloading: "downloading",
  downloaded: "downloaded",
  error: "error"
};
const APP_UPDATE_RELEASE_URL = "https://github.com/algerkong/AlgerMusicPlayer/releases/latest";
function createDefaultAppUpdateState(currentVersion = "") {
  return {
    supported: false,
    status: APP_UPDATE_STATUS.idle,
    currentVersion,
    availableVersion: null,
    releaseNotes: "",
    releaseDate: null,
    releasePageUrl: APP_UPDATE_RELEASE_URL,
    downloadProgress: 0,
    downloadedBytes: 0,
    totalBytes: 0,
    bytesPerSecond: 0,
    errorMessage: null,
    checkedAt: null
  };
}
const { autoUpdater } = electronUpdater;
let updateState = createDefaultAppUpdateState(electron.app.getVersion());
let isInitialized = false;
let checkForUpdatesPromise = null;
let downloadUpdatePromise = null;
const isAutoUpdateSupported = () => {
  if (process.platform === "linux") {
    return Boolean(process.env.APPIMAGE);
  }
  return true;
};
const normalizeReleaseNotes = (releaseNotes) => {
  if (typeof releaseNotes === "string") {
    return releaseNotes;
  }
  if (Array.isArray(releaseNotes)) {
    return releaseNotes.map((item) => {
      const version = item.version ? `## ${item.version}` : "";
      return [version, item.note].filter(Boolean).join("\n");
    }).join("\n\n");
  }
  return "";
};
const broadcastUpdateState = () => {
  for (const window2 of electron.BrowserWindow.getAllWindows()) {
    window2.webContents.send("app-update:state", updateState);
  }
};
const setUpdateState = (partial) => {
  updateState = {
    ...updateState,
    ...partial
  };
  broadcastUpdateState();
};
const resetUpdateState = () => {
  updateState = {
    ...createDefaultAppUpdateState(electron.app.getVersion()),
    supported: isAutoUpdateSupported()
  };
};
const getUnsupportedMessage = () => {
  if (!electron.app.isPackaged) {
    return "当前环境为开发模式，自动更新仅在打包后的应用内可用";
  }
  if (process.platform === "linux") {
    return "当前 Linux 安装方式不支持自动更新，请前往官网下载安装包更新";
  }
  return "当前环境不支持自动更新，请前往官网下载安装包更新";
};
const applyUpdateInfo = (status, info) => {
  setUpdateState({
    status,
    availableVersion: info?.version ?? null,
    releaseDate: info?.releaseDate ?? null,
    releaseNotes: info ? normalizeReleaseNotes(info.releaseNotes) : "",
    releasePageUrl: APP_UPDATE_RELEASE_URL,
    errorMessage: null,
    checkedAt: Date.now()
  });
};
const checkForUpdates = async (options = {}) => {
  if (!updateState.supported) {
    const errorMessage = options.manual ? getUnsupportedMessage() : null;
    setUpdateState({
      status: options.manual ? APP_UPDATE_STATUS.error : APP_UPDATE_STATUS.idle,
      errorMessage
    });
    return updateState;
  }
  if (updateState.status === APP_UPDATE_STATUS.available || updateState.status === APP_UPDATE_STATUS.downloading || updateState.status === APP_UPDATE_STATUS.downloaded) {
    return updateState;
  }
  if (checkForUpdatesPromise) {
    return await checkForUpdatesPromise;
  }
  checkForUpdatesPromise = (async () => {
    try {
      setUpdateState({
        status: APP_UPDATE_STATUS.checking,
        errorMessage: null,
        checkedAt: Date.now()
      });
      await autoUpdater.checkForUpdates();
      return updateState;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "检查更新失败";
      setUpdateState({
        status: APP_UPDATE_STATUS.error,
        errorMessage,
        checkedAt: Date.now()
      });
      return updateState;
    } finally {
      checkForUpdatesPromise = null;
    }
  })();
  return await checkForUpdatesPromise;
};
const downloadUpdate = async () => {
  if (!updateState.supported) {
    setUpdateState({
      status: APP_UPDATE_STATUS.error,
      errorMessage: getUnsupportedMessage()
    });
    return updateState;
  }
  if (updateState.status === APP_UPDATE_STATUS.downloaded) {
    return updateState;
  }
  if (!hasDownloadableUpdate()) {
    setUpdateState({
      status: APP_UPDATE_STATUS.error,
      errorMessage: "当前没有可下载的更新"
    });
    return updateState;
  }
  if (downloadUpdatePromise) {
    return await downloadUpdatePromise;
  }
  downloadUpdatePromise = (async () => {
    try {
      await autoUpdater.downloadUpdate();
      return updateState;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "下载更新失败";
      setUpdateState({
        status: APP_UPDATE_STATUS.error,
        errorMessage
      });
      return updateState;
    } finally {
      downloadUpdatePromise = null;
    }
  })();
  return await downloadUpdatePromise;
};
const hasDownloadableUpdate = () => {
  return updateState.status === APP_UPDATE_STATUS.available;
};
const openReleasePage = async () => {
  await electron.shell.openExternal(updateState.releasePageUrl || APP_UPDATE_RELEASE_URL);
  return true;
};
function setupUpdateHandlers(mainWindow2) {
  if (isInitialized) {
    mainWindow2.webContents.once("did-finish-load", () => {
      mainWindow2.webContents.send("app-update:state", updateState);
    });
    return;
  }
  isInitialized = true;
  resetUpdateState();
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on("checking-for-update", () => {
    setUpdateState({
      status: APP_UPDATE_STATUS.checking,
      errorMessage: null,
      checkedAt: Date.now()
    });
  });
  autoUpdater.on("update-available", (info) => {
    applyUpdateInfo(APP_UPDATE_STATUS.available, info);
  });
  autoUpdater.on("update-not-available", () => {
    setUpdateState({
      status: APP_UPDATE_STATUS.notAvailable,
      availableVersion: null,
      releaseNotes: "",
      releaseDate: null,
      errorMessage: null,
      checkedAt: Date.now()
    });
  });
  autoUpdater.on("download-progress", (progress) => {
    setUpdateState({
      status: APP_UPDATE_STATUS.downloading,
      downloadProgress: progress.percent,
      downloadedBytes: progress.transferred,
      totalBytes: progress.total,
      bytesPerSecond: progress.bytesPerSecond,
      errorMessage: null
    });
  });
  autoUpdater.on("update-downloaded", (info) => {
    setUpdateState({
      status: APP_UPDATE_STATUS.downloaded,
      availableVersion: info.version,
      releaseNotes: normalizeReleaseNotes(info.releaseNotes),
      releaseDate: info.releaseDate,
      downloadProgress: 100,
      downloadedBytes: info.files.reduce((total, file) => total + (file.size ?? 0), 0),
      totalBytes: info.files.reduce((total, file) => total + (file.size ?? 0), 0),
      bytesPerSecond: 0,
      errorMessage: null
    });
  });
  autoUpdater.on("error", (error) => {
    setUpdateState({
      status: APP_UPDATE_STATUS.error,
      errorMessage: error?.message ?? "自动更新失败"
    });
  });
  electron.ipcMain.handle("app-update:get-state", async () => {
    return updateState;
  });
  electron.ipcMain.handle("app-update:check", async (_event, options) => {
    return await checkForUpdates(options);
  });
  electron.ipcMain.handle("app-update:download", async () => {
    return await downloadUpdate();
  });
  electron.ipcMain.handle("app-update:quit-and-install", async () => {
    autoUpdater.quitAndInstall(false, true);
    return true;
  });
  electron.ipcMain.handle("app-update:open-release-page", async () => {
    return await openReleasePage();
  });
  mainWindow2.webContents.once("did-finish-load", () => {
    mainWindow2.webContents.send("app-update:state", updateState);
  });
}
const store$2 = new Store();
const DEFAULT_MAIN_WIDTH = 1200;
const DEFAULT_MAIN_HEIGHT = 780;
const DEFAULT_MINI_WIDTH = 340;
const DEFAULT_MINI_HEIGHT = 64;
const DEFAULT_MINI_EXPANDED_HEIGHT = 400;
const WINDOW_STATE_KEY = "windowState";
const ABSOLUTE_MIN_WIDTH = 900;
const ABSOLUTE_MIN_HEIGHT = 640;
let MIN_WIDTH = ABSOLUTE_MIN_WIDTH;
let MIN_HEIGHT = ABSOLUTE_MIN_HEIGHT;
let ipcHandlersRegistered = false;
class WindowSizeManager {
  store;
  mainWindow = null;
  savedState = null;
  isInitialized = false;
  constructor() {
    this.store = store$2;
  }
  /**
   * 初始化窗口大小管理器
   * 必须在app ready后调用
   */
  initialize() {
    if (!electron.app.isReady()) {
      console.warn("WindowSizeManager.initialize() 必须在 app ready 之后调用！");
      return;
    }
    if (this.isInitialized) {
      return;
    }
    this.initMinimumWindowSize();
    this.setupIPCHandlers();
    this.isInitialized = true;
    console.log("窗口大小管理器初始化完成");
  }
  /**
   * 设置主窗口引用
   */
  setMainWindow(win) {
    if (!this.isInitialized) {
      this.initialize();
    }
    this.mainWindow = win;
    this.savedState = this.getWindowState();
    this.setupEventListeners(win);
    this.saveWindowState(win);
  }
  /**
   * 初始化最小窗口尺寸
   */
  initMinimumWindowSize() {
    if (!electron.app.isReady()) {
      console.warn("不能在 app ready 之前访问 screen 模块");
      return;
    }
    try {
      const { width: workAreaWidth, height: workAreaHeight } = electron.screen.getPrimaryDisplay().workArea;
      MIN_WIDTH = Math.max(ABSOLUTE_MIN_WIDTH, Math.round(workAreaWidth * 0.3));
      MIN_HEIGHT = Math.max(ABSOLUTE_MIN_HEIGHT, Math.round(workAreaHeight * 0.3));
      console.log(`设置最小窗口尺寸: ${MIN_WIDTH}x${MIN_HEIGHT}`);
    } catch (error) {
      console.error("初始化最小窗口尺寸失败:", error);
      MIN_WIDTH = ABSOLUTE_MIN_WIDTH;
      MIN_HEIGHT = ABSOLUTE_MIN_HEIGHT;
    }
  }
  /**
   * 设置事件监听器
   */
  setupEventListeners(win) {
    win.on("resize", () => {
      if (!win.isDestroyed() && !win.isMinimized()) {
        this.saveWindowState(win);
      }
    });
    win.on("move", () => {
      if (!win.isDestroyed() && !win.isMinimized()) {
        this.saveWindowState(win);
      }
    });
    win.on("maximize", () => {
      if (!win.isDestroyed()) {
        this.saveWindowState(win);
      }
    });
    win.on("unmaximize", () => {
      if (!win.isDestroyed()) {
        this.saveWindowState(win);
      }
    });
    win.on("close", () => {
      if (!win.isDestroyed()) {
        this.saveWindowState(win);
      }
    });
    win.webContents.on("did-finish-load", () => {
      this.enforceCorrectSize(win);
    });
    win.on("ready-to-show", () => {
      this.enforceCorrectSize(win);
    });
  }
  /**
   * 强制应用正确的窗口大小
   */
  enforceCorrectSize(win) {
    if (!this.savedState || win.isMaximized() || win.isMinimized() || win.isDestroyed()) {
      return;
    }
    const [currentWidth, currentHeight] = win.getSize();
    if (Math.abs(currentWidth - this.savedState.width) > 2 || Math.abs(currentHeight - this.savedState.height) > 2) {
      console.log(
        `强制调整窗口大小: 当前=${currentWidth}x${currentHeight}, 目标=${this.savedState.width}x${this.savedState.height}`
      );
      const [minWidth, minHeight] = win.getMinimumSize();
      win.setMinimumSize(1, 1);
      win.setSize(this.savedState.width, this.savedState.height, false);
      win.setMinimumSize(minWidth, minHeight);
      const [newWidth, newHeight] = win.getSize();
      console.log(`调整后窗口大小: ${newWidth}x${newHeight}`);
      if (Math.abs(newWidth - this.savedState.width) > 1 || Math.abs(newHeight - this.savedState.height) > 1) {
        console.log(`窗口大小调整后仍不一致，将再次尝试调整`);
        setTimeout(() => {
          if (!win.isDestroyed() && !win.isMaximized() && !win.isMinimized()) {
            win.setSize(this.savedState.width, this.savedState.height, false);
          }
        }, 50);
      }
    }
  }
  /**
   * 开启尺寸强制执行定时器
   */
  // private startSizeEnforcement(win: BrowserWindow): void {
  //   // 清除之前的定时器
  //   if (this.enforceTimer) {
  //     clearInterval(this.enforceTimer);
  //     this.enforceTimer = null;
  //   }
  //   this.enforceCount = 0;
  //   // 创建新的定时器，每50ms检查一次窗口大小
  //   this.enforceTimer = setInterval(() => {
  //     if (this.enforceCount >= this.MAX_ENFORCE_COUNT ||
  //         !this.savedState ||
  //         win.isDestroyed() ||
  //         win.isMaximized() ||
  //         win.isMinimized()) {
  //       // 达到最大检查次数或不需要检查，清除定时器
  //       if (this.enforceTimer) {
  //         clearInterval(this.enforceTimer);
  //         this.enforceTimer = null;
  //       }
  //       return;
  //     }
  //     const [currentWidth, currentHeight] = win.getSize();
  //     if (Math.abs(currentWidth - this.savedState.width) > 2 ||
  //         Math.abs(currentHeight - this.savedState.height) > 2) {
  //       console.log(`[定时检查] 强制调整窗口大小: 当前=${currentWidth}x${currentHeight}, 目标=${this.savedState.width}x${this.savedState.height}`);
  //       // 临时禁用minimum size限制
  //       const [minWidth, minHeight] = win.getMinimumSize();
  //       win.setMinimumSize(1, 1);
  //       // 强制设置正确大小
  //       win.setSize(this.savedState.width, this.savedState.height, false);
  //       // 恢复原始minimum size
  //       win.setMinimumSize(minWidth, minHeight);
  //       // 验证尺寸设置是否成功
  //       const [newWidth, newHeight] = win.getSize();
  //       if (Math.abs(newWidth - this.savedState.width) <= 1 &&
  //           Math.abs(newHeight - this.savedState.height) <= 1) {
  //         console.log(`窗口大小已成功调整为目标尺寸: ${newWidth}x${newHeight}`);
  //       }
  //     }
  //     this.enforceCount++;
  //   }, 50);
  // }
  /**
   * 获取窗口创建选项
   */
  getWindowOptions() {
    if (!this.isInitialized && electron.app.isReady()) {
      this.initialize();
    }
    const savedState = this.getWindowState();
    const options = {
      width: savedState?.width || DEFAULT_MAIN_WIDTH,
      height: savedState?.height || DEFAULT_MAIN_HEIGHT,
      minWidth: MIN_WIDTH,
      minHeight: MIN_HEIGHT,
      show: false,
      frame: false,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true
      }
    };
    if (savedState?.x !== void 0 && savedState?.y !== void 0 && electron.app.isReady()) {
      if (this.isPositionVisible(savedState.x, savedState.y)) {
        options.x = savedState.x;
        options.y = savedState.y;
      }
    }
    console.log(
      `窗口创建选项: 大小=${options.width}x${options.height}, 位置=(${options.x}, ${options.y})`
    );
    return options;
  }
  /**
   * 应用窗口初始状态
   * 在窗口创建后调用
   */
  applyInitialState(win) {
    const savedState = this.getWindowState();
    if (!savedState) {
      win.center();
      return;
    }
    if (savedState.isMaximized) {
      console.log("应用已保存的最大化状态");
      win.maximize();
    } else if (!electron.app.isReady() || savedState.x === void 0 || savedState.y === void 0 || !this.isPositionVisible(savedState.x, savedState.y)) {
      console.log("保存的位置无效，窗口居中显示");
      win.center();
    }
  }
  /**
   * 保存窗口状态
   */
  saveWindowState(win) {
    if (win.isDestroyed()) {
      return this.savedState || {
        width: DEFAULT_MAIN_WIDTH,
        height: DEFAULT_MAIN_HEIGHT,
        isMaximized: false
      };
    }
    const [currentWidth, currentHeight] = win.getSize();
    const isMiniMode = currentWidth === DEFAULT_MINI_WIDTH && currentHeight === DEFAULT_MINI_HEIGHT;
    const isMaximized = win.isMaximized();
    let state;
    if (isMaximized) {
      const currentBounds = win.getBounds();
      const previousSize = this.savedState && !this.savedState.isMaximized ? { width: this.savedState.width, height: this.savedState.height } : { width: currentBounds.width, height: currentBounds.height };
      state = {
        width: previousSize.width,
        height: previousSize.height,
        x: currentBounds.x,
        y: currentBounds.y,
        isMaximized: true
      };
      console.log("state IsMaximized", state);
    } else if (win.isMinimized()) {
      console.log("state IsMinimized", this.savedState);
      return this.savedState || {
        width: DEFAULT_MAIN_WIDTH,
        height: DEFAULT_MAIN_HEIGHT,
        isMaximized: false
      };
    } else {
      const [width, height] = win.getSize();
      const [x, y] = win.getPosition();
      state = {
        width,
        height,
        x,
        y,
        isMaximized: false
      };
      console.log("state IsNormal", state);
    }
    if (isMiniMode) {
      console.log("检测到mini模式窗口，不保存到持久化存储");
      return state;
    }
    this.store.set(WINDOW_STATE_KEY, state);
    console.log(`已保存窗口状态: ${JSON.stringify(state)}`);
    this.savedState = state;
    console.log("state", state);
    return state;
  }
  /**
   * 获取保存的窗口状态
   */
  getWindowState() {
    const state = this.store.get(WINDOW_STATE_KEY);
    if (!state) {
      console.log("未找到保存的窗口状态，将使用默认值");
      return null;
    }
    const validatedState = {
      width: Math.max(MIN_WIDTH, state.width || DEFAULT_MAIN_WIDTH),
      height: Math.max(MIN_HEIGHT, state.height || DEFAULT_MAIN_HEIGHT),
      x: state.x,
      y: state.y,
      isMaximized: !!state.isMaximized
    };
    console.log(`读取保存的窗口状态: ${JSON.stringify(validatedState)}`);
    return validatedState;
  }
  /**
   * 检查位置是否在可见屏幕范围内
   */
  isPositionVisible(x, y) {
    if (!electron.app.isReady()) {
      return false;
    }
    try {
      const displays = electron.screen.getAllDisplays();
      for (const display of displays) {
        const { x: screenX, y: screenY, width, height } = display.workArea;
        if (x >= screenX && x < screenX + width && y >= screenY && y < screenY + height) {
          return true;
        }
      }
    } catch (error) {
      console.error("检查位置可见性失败:", error);
      return false;
    }
    return false;
  }
  /**
   * 计算适合当前缩放比的缩放因子
   */
  calculateContentZoomFactor() {
    if (!electron.app.isReady()) {
      return 1;
    }
    try {
      const { scaleFactor } = electron.screen.getPrimaryDisplay();
      let zoomFactor = 1;
      if (scaleFactor > 1) {
        if (scaleFactor >= 2.5) {
          zoomFactor = 0.7;
        } else if (scaleFactor >= 2) {
          zoomFactor = 0.8;
        } else if (scaleFactor >= 1.5) {
          zoomFactor = 0.85;
        } else if (scaleFactor > 1.25) {
          zoomFactor = 0.9;
        } else {
          zoomFactor = 1;
        }
      }
      const userZoomFactor = this.store.get("set.contentZoomFactor");
      if (userZoomFactor) {
        zoomFactor = userZoomFactor;
      }
      return zoomFactor;
    } catch (error) {
      console.error("计算内容缩放因子失败:", error);
      return 1;
    }
  }
  /**
   * 应用页面内容缩放
   */
  applyContentZoom(win) {
    const zoomFactor = this.calculateContentZoomFactor();
    win.webContents.setZoomFactor(zoomFactor);
    if (electron.app.isReady()) {
      try {
        console.log(
          `应用页面缩放因子: ${zoomFactor}, 系统缩放比: ${electron.screen.getPrimaryDisplay().scaleFactor}`
        );
      } catch (error) {
        console.error("获取系统缩放比失败:", error);
      }
    } else {
      console.log(`应用页面缩放因子: ${zoomFactor}`);
    }
  }
  /**
   * 初始化IPC消息处理程序
   */
  setupIPCHandlers() {
    if (ipcHandlersRegistered) {
      console.log("IPC处理程序已注册，跳过重复注册");
      return;
    }
    console.log("注册窗口大小相关的IPC处理程序");
    ipcHandlersRegistered = true;
    const removeHandlerSafely = (channel) => {
      try {
        electron.ipcMain.removeHandler(channel);
      } catch (error) {
        console.warn(`移除IPC处理程序 ${channel} 时出错:`, error);
      }
    };
    removeHandlerSafely("get-content-zoom");
    removeHandlerSafely("get-system-scale-factor");
    electron.ipcMain.on("set-content-zoom", (event, zoomFactor) => {
      const win = electron.BrowserWindow.fromWebContents(event.sender);
      if (win && !win.isDestroyed()) {
        win.webContents.setZoomFactor(zoomFactor);
        this.store.set("set.contentZoomFactor", zoomFactor);
      }
    });
    electron.ipcMain.handle("get-content-zoom", (event) => {
      const win = electron.BrowserWindow.fromWebContents(event.sender);
      if (win && !win.isDestroyed()) {
        return win.webContents.getZoomFactor();
      }
      return 1;
    });
    electron.ipcMain.handle("get-system-scale-factor", () => {
      if (!electron.app.isReady()) {
        return 1;
      }
      try {
        return electron.screen.getPrimaryDisplay().scaleFactor;
      } catch (error) {
        console.error("获取系统缩放因子失败:", error);
        return 1;
      }
    });
    electron.ipcMain.on("reset-content-zoom", (event) => {
      const win = electron.BrowserWindow.fromWebContents(event.sender);
      if (win && !win.isDestroyed()) {
        this.store.delete("set.contentZoomFactor");
        this.applyContentZoom(win);
      }
    });
    electron.ipcMain.on("resize-window", (event, width, height) => {
      const win = electron.BrowserWindow.fromWebContents(event.sender);
      if (win && !win.isDestroyed()) {
        console.log(`接收到调整窗口大小请求: ${width}x${height}`);
        const adjustedWidth = Math.max(width, MIN_WIDTH);
        const adjustedHeight = Math.max(height, MIN_HEIGHT);
        win.setSize(adjustedWidth, adjustedHeight);
        console.log(`窗口大小已调整为: ${adjustedWidth}x${adjustedHeight}`);
        this.saveWindowState(win);
      }
    });
    electron.ipcMain.on("resize-mini-window", (event, showPlaylist) => {
      const win = electron.BrowserWindow.fromWebContents(event.sender);
      if (win && !win.isDestroyed()) {
        if (showPlaylist) {
          console.log(`扩大迷你窗口至 ${DEFAULT_MINI_WIDTH} x ${DEFAULT_MINI_EXPANDED_HEIGHT}`);
          win.setMinimumSize(DEFAULT_MINI_WIDTH, DEFAULT_MINI_HEIGHT);
          win.setMaximumSize(DEFAULT_MINI_WIDTH, DEFAULT_MINI_EXPANDED_HEIGHT);
          win.setSize(DEFAULT_MINI_WIDTH, DEFAULT_MINI_EXPANDED_HEIGHT, false);
        } else {
          console.log(`缩小迷你窗口至 ${DEFAULT_MINI_WIDTH} x ${DEFAULT_MINI_HEIGHT}`);
          win.setMaximumSize(DEFAULT_MINI_WIDTH, DEFAULT_MINI_HEIGHT);
          win.setMinimumSize(DEFAULT_MINI_WIDTH, DEFAULT_MINI_HEIGHT);
          win.setSize(DEFAULT_MINI_WIDTH, DEFAULT_MINI_HEIGHT, false);
        }
      }
    });
    if (electron.app.isReady()) {
      electron.screen.on("display-metrics-changed", (_event, _display, changedMetrics) => {
        if (this.mainWindow && !this.mainWindow.isDestroyed()) {
          if (changedMetrics.includes("scaleFactor")) {
            this.applyContentZoom(this.mainWindow);
          }
          this.initMinimumWindowSize();
        }
      });
    }
    this.store.onDidChange("set.contentZoomFactor", () => {
      if (this.mainWindow && !this.mainWindow.isDestroyed()) {
        this.applyContentZoom(this.mainWindow);
      }
    });
  }
}
const windowSizeManager = new WindowSizeManager();
const initWindowSizeManager = () => {
  if (electron.app.isReady()) {
    windowSizeManager.initialize();
  } else {
    electron.app.on("ready", () => {
      windowSizeManager.initialize();
    });
  }
};
const getWindowOptions = () => {
  return windowSizeManager.getWindowOptions();
};
const applyInitialState = (win) => {
  windowSizeManager.applyInitialState(win);
};
const saveWindowState = (win) => {
  return windowSizeManager.saveWindowState(win);
};
const getWindowState = () => {
  return windowSizeManager.getWindowState();
};
const applyContentZoom = (win) => {
  windowSizeManager.applyContentZoom(win);
};
const initWindowSizeHandlers = (mainWindow2) => {
  if (!electron.app.isReady()) {
    electron.app.on("ready", () => {
      if (mainWindow2) {
        windowSizeManager.setMainWindow(mainWindow2);
      }
    });
  } else {
    if (mainWindow2) {
      windowSizeManager.setMainWindow(mainWindow2);
    }
  }
};
const calculateMinimumWindowSize = () => {
  return { minWidth: MIN_WIDTH, minHeight: MIN_HEIGHT };
};
const store$1 = new Store();
let mainWindowInstance = null;
let isPlaying = false;
let isAppQuitting = false;
let preMiniModeState = {
  width: DEFAULT_MAIN_WIDTH,
  height: DEFAULT_MAIN_HEIGHT,
  x: void 0,
  y: void 0,
  isMaximized: false
};
function setAppQuitting(quitting) {
  isAppQuitting = quitting;
}
function initializeProxy() {
  const defaultConfig = {
    enable: false,
    protocol: "http",
    host: "127.0.0.1",
    port: 7890
  };
  const proxyConfig2 = store$1.get("set.proxyConfig", defaultConfig);
  if (proxyConfig2?.enable) {
    const proxyRules = `${proxyConfig2.protocol}://${proxyConfig2.host}:${proxyConfig2.port}`;
    electron.session.defaultSession.setProxy({ proxyRules });
  } else {
    electron.session.defaultSession.setProxy({ proxyRules: "" });
  }
}
function setThumbarButtons(window2) {
  window2.setThumbarButtons([
    {
      tooltip: "prev",
      icon: electron.nativeImage.createFromPath(path.join(electron.app.getAppPath(), "resources/icons", "prev.png")),
      click() {
        window2.webContents.send("global-shortcut", "prevPlay");
      }
    },
    {
      tooltip: isPlaying ? "pause" : "play",
      icon: electron.nativeImage.createFromPath(
        path.join(electron.app.getAppPath(), "resources/icons", isPlaying ? "pause.png" : "play.png")
      ),
      click() {
        window2.webContents.send("global-shortcut", "togglePlay");
      }
    },
    {
      tooltip: "next",
      icon: electron.nativeImage.createFromPath(path.join(electron.app.getAppPath(), "resources/icons", "next.png")),
      click() {
        window2.webContents.send("global-shortcut", "nextPlay");
      }
    }
  ]);
}
function initializeWindowManager() {
  initializeProxy();
  electron.ipcMain.on("minimize-window", (event) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    if (win) {
      win.minimize();
    }
  });
  electron.ipcMain.on("maximize-window", (event) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    if (win) {
      if (win.isMaximized()) {
        win.unmaximize();
      } else {
        win.maximize();
      }
    }
  });
  electron.ipcMain.on("close-window", (event) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    if (win) {
      if (process.platform === "darwin") {
        win.hide();
      } else {
        win.destroy();
        electron.app.quit();
      }
    }
  });
  electron.ipcMain.on("quit-app", () => {
    setAppQuitting(true);
    electron.app.quit();
  });
  electron.ipcMain.on("mini-tray", (event) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    if (win) {
      win.hide();
    }
  });
  electron.ipcMain.on("mini-window", (event) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    if (win) {
      preMiniModeState = saveWindowState(win);
      console.log("保存正常模式状态用于恢复:", JSON.stringify(preMiniModeState));
      const display = electron.screen.getDisplayMatching(win.getBounds());
      const { width: screenWidth, x: screenX } = display.workArea;
      win.unmaximize();
      win.setMinimumSize(DEFAULT_MINI_WIDTH, DEFAULT_MINI_HEIGHT);
      win.setMaximumSize(DEFAULT_MINI_WIDTH, DEFAULT_MINI_HEIGHT);
      win.setSize(DEFAULT_MINI_WIDTH, DEFAULT_MINI_HEIGHT, false);
      win.setPosition(
        screenX + screenWidth - DEFAULT_MINI_WIDTH - 20,
        display.workArea.y + 20,
        false
      );
      win.setAlwaysOnTop(true);
      win.setSkipTaskbar(false);
      win.setResizable(false);
      win.webContents.send("navigate", "/mini");
      win.webContents.send("mini-mode", true);
      win.webContents.setZoomFactor(1);
    }
  });
  electron.ipcMain.on("restore-window", (event) => {
    const win = electron.BrowserWindow.fromWebContents(event.sender);
    if (win) {
      win.setResizable(true);
      win.setMaximumSize(0, 0);
      console.log("从迷你模式恢复，使用保存的状态:", JSON.stringify(preMiniModeState));
      const { minWidth, minHeight } = calculateMinimumWindowSize();
      win.setMinimumSize(minWidth, minHeight);
      win.setAlwaysOnTop(false);
      win.setSkipTaskbar(false);
      win.webContents.send("navigate", "/");
      win.webContents.send("mini-mode", false);
      setTimeout(() => {
        if (preMiniModeState.x !== void 0 && preMiniModeState.y !== void 0) {
          win.setPosition(preMiniModeState.x, preMiniModeState.y, false);
        } else {
          win.center();
        }
        if (preMiniModeState.isMaximized) {
          win.maximize();
        } else {
          win.setSize(preMiniModeState.width, preMiniModeState.height, false);
        }
        applyContentZoom(win);
        setTimeout(() => {
          if (!win.isDestroyed() && !win.isMaximized() && !win.isMinimized()) {
            const [width, height] = win.getSize();
            if (Math.abs(width - preMiniModeState.width) > 2 || Math.abs(height - preMiniModeState.height) > 2) {
              console.log(
                `恢复后窗口大小不一致，再次调整: 当前=${width}x${height}, 目标=${preMiniModeState.width}x${preMiniModeState.height}`
              );
              win.setSize(preMiniModeState.width, preMiniModeState.height, false);
            }
          }
        }, 150);
      }, 50);
    }
  });
  electron.ipcMain.on("update-play-state", (_, playing) => {
    isPlaying = playing;
    if (mainWindowInstance) {
      setThumbarButtons(mainWindowInstance);
    }
  });
  store$1.onDidChange("set.proxyConfig", () => {
    initializeProxy();
  });
  initWindowSizeHandlers(mainWindowInstance);
  electron.app.on("activate", () => {
    if (mainWindowInstance && !mainWindowInstance.isDestroyed()) {
      if (!mainWindowInstance.isVisible()) {
        mainWindowInstance.show();
      }
    }
  });
}
function createMainWindow(icon2) {
  console.log("开始创建主窗口...");
  const options = getWindowOptions();
  options.icon = icon2;
  options.webPreferences = {
    preload: path.join(__dirname, "../preload/index.js"),
    sandbox: false,
    contextIsolation: true,
    webSecurity: false
  };
  console.log(
    `创建窗口，使用选项: ${JSON.stringify({
      width: options.width,
      height: options.height,
      x: options.x,
      y: options.y,
      minWidth: options.minWidth,
      minHeight: options.minHeight
    })}`
  );
  const mainWindow2 = new electron.BrowserWindow(options);
  const appOrigin = (() => {
    if (!utils$2.is.dev || !process.env.ELECTRON_RENDERER_URL) return null;
    try {
      return new URL(process.env.ELECTRON_RENDERER_URL).origin;
    } catch {
      return null;
    }
  })();
  const shouldOpenInBrowser = (targetUrl) => {
    try {
      const parsedUrl = new URL(targetUrl);
      if (parsedUrl.protocol === "mailto:" || parsedUrl.protocol === "tel:") {
        return true;
      }
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        return false;
      }
      if (appOrigin && parsedUrl.origin === appOrigin) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  };
  const openInSystemBrowser = (targetUrl) => {
    electron.shell.openExternal(targetUrl).catch((error) => {
      console.error("打开外部链接失败:", targetUrl, error);
    });
  };
  mainWindow2.removeMenu();
  applyInitialState(mainWindow2);
  const savedState = getWindowState();
  if (savedState) {
    preMiniModeState = { ...savedState };
  }
  mainWindow2.on("show", () => {
    setThumbarButtons(mainWindow2);
  });
  mainWindow2.on("close", (event) => {
    if (process.platform === "darwin") {
      if (!isAppQuitting) {
        event.preventDefault();
        mainWindow2.hide();
        return;
      }
    }
  });
  mainWindow2.on("ready-to-show", () => {
    const [width, height] = mainWindow2.getSize();
    console.log(`窗口显示前的大小: ${width}x${height}`);
    if (savedState && !savedState.isMaximized) {
      mainWindow2.setSize(savedState.width, savedState.height, false);
    }
    mainWindow2.show();
    applyContentZoom(mainWindow2);
    setTimeout(() => {
      if (!mainWindow2.isDestroyed() && !mainWindow2.isMaximized()) {
        const [currentWidth, currentHeight] = mainWindow2.getSize();
        if (savedState && !savedState.isMaximized) {
          if (Math.abs(currentWidth - savedState.width) > 2 || Math.abs(currentHeight - savedState.height) > 2) {
            console.log(
              `窗口大小不匹配，再次调整: 当前=${currentWidth}x${currentHeight}, 目标=${savedState.width}x${savedState.height}`
            );
            mainWindow2.setSize(savedState.width, savedState.height, false);
          }
        }
      }
    }, 100);
  });
  mainWindow2.webContents.on("will-navigate", (event, targetUrl) => {
    if (!shouldOpenInBrowser(targetUrl)) return;
    event.preventDefault();
    openInSystemBrowser(targetUrl);
  });
  mainWindow2.webContents.setWindowOpenHandler((details) => {
    if (shouldOpenInBrowser(details.url)) {
      openInSystemBrowser(details.url);
    }
    return { action: "deny" };
  });
  if (utils$2.is.dev && process.env.ELECTRON_RENDERER_URL) {
    mainWindow2.webContents.openDevTools({ mode: "detach" });
    mainWindow2.loadURL(process.env.ELECTRON_RENDERER_URL);
    electron.globalShortcut.register("CommandOrControl+Shift+I", () => {
      mainWindow2.webContents.openDevTools({ mode: "detach" });
    });
  } else {
    mainWindow2.loadFile(path.join(__dirname, "../renderer/index.html"));
  }
  initWindowSizeHandlers(mainWindow2);
  mainWindowInstance = mainWindow2;
  return mainWindow2;
}
const ALL_PLATFORMS = ["migu", "kugou", "kuwo", "pyncmd"];
function ensureDataStructure(data) {
  if (!data) {
    return {
      name: "",
      artists: [],
      album: { name: "" }
    };
  }
  if (data.name === void 0 || data.name === null) {
    data.name = "";
  }
  if (!data.artists || !Array.isArray(data.artists)) {
    data.artists = data.ar && Array.isArray(data.ar) ? data.ar : [];
  }
  if (data.artists.length > 0) {
    data.artists = data.artists.map((artist2) => {
      return artist2 ? { name: artist2.name || "" } : { name: "" };
    });
  }
  if (!data.album || typeof data.album !== "object") {
    data.album = data.al && typeof data.al === "object" ? data.al : { name: "" };
  }
  if (!data.album.name) {
    data.album.name = "";
  }
  return data;
}
const unblockMusic = async (id, songData, retryCount = 1, enabledPlatforms) => {
  const filteredPlatforms = enabledPlatforms ? enabledPlatforms.filter((platform2) => ALL_PLATFORMS.includes(platform2)) : ALL_PLATFORMS;
  const processedSongData = ensureDataStructure(songData);
  const retry = async (attempt) => {
    try {
      const data = await match(parseInt(String(id), 10), filteredPlatforms, processedSongData);
      const result = {
        data: {
          data,
          params: {
            id: parseInt(String(id), 10),
            type: "song"
          }
        }
      };
      return result;
    } catch (err) {
      if (attempt < retryCount) {
        await new Promise((resolve) => setTimeout(resolve, 100 * attempt));
        return retry(attempt + 1);
      }
      throw new Error(
        `音乐解析失败 (ID: ${id}): ${err instanceof Error ? err.message : "未知错误"}`
      );
    }
  };
  return retry(1);
};
if (!fs.existsSync(path.resolve(os.tmpdir(), "anonymous_token"))) {
  fs.writeFileSync(path.resolve(os.tmpdir(), "anonymous_token"), "", "utf-8");
}
const store = new Store();
electron.ipcMain.handle("unblock-music", async (_event, id, songData, enabledSources) => {
  try {
    const result = await unblockMusic(id, songData, 1, enabledSources);
    return result;
  } catch (error) {
    console.error("音乐解析失败:", error);
    return { error: error.message || "未知错误" };
  }
});
function checkPortAvailable(port) {
  return new Promise((resolve) => {
    const net = require("net");
    const tester = net.createServer().once("error", () => {
      resolve(false);
    }).once("listening", () => {
      tester.close(() => resolve(true));
    }).listen(port);
  });
}
async function startMusicApi() {
  console.log("MUSIC API STARTING...");
  const settings2 = store.get("set");
  let port = settings2?.musicApiPort || 30488;
  const maxRetries = 10;
  for (let i = 0; i < maxRetries; i++) {
    const isAvailable = await checkPortAvailable(port);
    if (isAvailable) {
      break;
    }
    console.log(`端口 ${port} 被占用，尝试切换到端口 ${port + 1}`);
    port++;
  }
  const originalPort = settings2?.musicApiPort || 30488;
  if (port !== originalPort) {
    console.log(`端口从 ${originalPort} 切换到 ${port}`);
    store.set("set", { ...settings2, musicApiPort: port });
  }
  try {
    const server2 = require("netease-cloud-music-api-alger/server");
    await server2.serveNcmApi({
      port,
      // 安全默认值：仅监听本机回环地址，避免对局域网暴露
      host: "127.0.0.1"
    });
    console.log(`MUSIC API STARTED on port ${port}`);
  } catch (error) {
    console.error(`MUSIC API 启动失败:`, error);
    throw error;
  }
}
const iconPath = path.join(__dirname, "../../resources");
const icon = electron.nativeImage.createFromPath(
  process.platform === "darwin" ? path.join(iconPath, "icon.icns") : path.join(iconPath, "icon.png")
);
let mainWindow;
function initialize(configStore) {
  const store2 = configStore;
  const savedLanguage = store2.get("set.language");
  if (savedLanguage) {
    mainI18n.global.locale = savedLanguage;
  }
  initializeFileManager();
  initializeCacheManager();
  initializeOtherApi();
  initializeWindowManager();
  initializeFonts();
  initializeLoginWindow();
  initializeLocalMusicScanner();
  mainWindow = createMainWindow(icon);
  initializeTray(iconPath, mainWindow);
  startMusicApi();
  initLxMusicHttp();
  loadLyricWindow(electron.ipcMain, mainWindow);
  initializeShortcuts(mainWindow);
  initializeRemoteControl(mainWindow);
  setupUpdateHandlers(mainWindow);
}
const isSingleInstance = electron.app.requestSingleInstanceLock();
if (!isSingleInstance) {
  electron.app.quit();
} else {
  try {
    const store2 = initializeConfig();
    const enableGpuAcceleration2 = store2.get("set.enableGpuAcceleration", true);
    if (!enableGpuAcceleration2) {
      console.log("GPU加速已禁用");
      electron.app.disableHardwareAcceleration();
    } else {
      console.log("GPU加速已启用");
    }
  } catch (error) {
    console.error("GPU加速设置初始化失败:", error);
  }
  electron.app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) {
        mainWindow.restore();
      }
      mainWindow.show();
      mainWindow.focus();
    }
  });
  electron.app.whenReady().then(() => {
    utils$2.electronApp.setAppUserModelId("com.alger.music");
    electron.app.on("browser-window-created", (_, window2) => {
      utils$2.optimizer.watchWindowShortcuts(window2);
    });
    initWindowSizeManager();
    electron.session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
      if (permission === "media" || permission === "audioCapture") {
        callback(true);
        return;
      }
      callback(true);
    });
    electron.session.defaultSession.setPermissionCheckHandler(() => {
      return true;
    });
    const store2 = initializeConfig();
    initialize(store2);
    electron.app.on("activate", () => {
      if (mainWindow === null) initialize(store2);
    });
  });
  electron.ipcMain.on("change-language", (_, locale) => {
    mainI18n.global.locale = locale;
    updateTrayMenu(mainWindow);
    mainWindow?.webContents.send("language-changed", locale);
  });
  electron.ipcMain.on("update-play-state", (_, playing) => {
    updatePlayState(playing);
  });
  electron.ipcMain.on("update-current-song", (_, song) => {
    updateCurrentSong(song);
  });
  electron.app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
      electron.app.quit();
    }
  });
  electron.app.on("before-quit", () => {
    setAppQuitting(true);
  });
  electron.ipcMain.on("restart", () => {
    electron.app.relaunch();
    electron.app.exit(0);
  });
  electron.ipcMain.on("get-arch", (event) => {
    event.returnValue = process.arch;
  });
}
