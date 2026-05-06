const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DSDRDc28.js","./index-mb1Yx6Tr.js","./home-BULSa1uh.js","./index-BxA1oK7h.css"])))=>i.map(i=>d[i]);
import { l as lodashExports, d as defineStore, s as shallowRef, r as ref, c as computed, _ as __vitePreload, t as triggerRef, g as getImgUrl, a as storeToRefs } from "./index-mb1Yx6Tr.js";
import { u as useThrottleFn, a as useSongDetail, p as preloadService, b as preloadCoverImage, c as performShuffle, d as useIntelligenceModeStore, e as usePlayerCoreStore, i as i18n, f as createDiscreteApi, g as useSleepTimerStore } from "./index-DSDRDc28.js";
import "./playlist-BilFLD_G.js";
import "./home-BULSa1uh.js";
let _message = null;
const getMessage = () => {
  if (!_message) _message = createDiscreteApi(["message"]).message;
  return _message;
};
const minifySong = (s) => ({
  id: s.id,
  name: s.name,
  picUrl: s.picUrl,
  ar: s.ar?.map((a) => ({ id: a.id, name: a.name })),
  al: s.al,
  source: s.source,
  dt: s.dt
});
const minifySongList = (list) => list?.map(minifySong) ?? [];
const pendingWrites = /* @__PURE__ */ new Map();
const flushPendingWrites = () => {
  pendingWrites.forEach((value, key) => {
    localStorage.setItem(key, value);
  });
  pendingWrites.clear();
};
const debouncedSetItem = lodashExports.debounce((key, value) => {
  localStorage.setItem(key, value);
  pendingWrites.delete(key);
}, 2e3);
const debouncedLocalStorage = {
  getItem: (key) => localStorage.getItem(key),
  setItem: (key, value) => {
    pendingWrites.set(key, value);
    debouncedSetItem(key, value);
  }
};
if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", flushPendingWrites);
}
const usePlaylistStore = defineStore(
  "playlist",
  () => {
    const playList = shallowRef([]);
    const playListIndex = ref(0);
    const playMode = ref(0);
    const originalPlayList = shallowRef([]);
    const playListDrawerVisible = ref(false);
    const consecutiveFailCount = ref(0);
    const MAX_CONSECUTIVE_FAILS = 5;
    const SINGLE_TRACK_MAX_RETRIES = 3;
    const currentPlayList = computed(() => playList.value);
    const currentPlayListIndex = computed(() => playListIndex.value);
    const fetchSongs = async (startIndex, endIndex) => {
      try {
        const songs = playList.value.slice(
          Math.max(0, startIndex),
          Math.min(endIndex, playList.value.length)
        );
        const { getSongDetail } = useSongDetail();
        const detailedSongs = await Promise.all(
          songs.map(async (song) => {
            try {
              if (!song.playMusicUrl || song.source === "netease" && !song.backgroundColor) {
                return await getSongDetail(song);
              }
              return song;
            } catch (error) {
              console.error("获取歌曲详情失败:", error);
              return song;
            }
          })
        );
        const nextSong = detailedSongs[0];
        if (nextSong && !(nextSong.lyric && nextSong.lyric.lrcTimeArray.length > 0)) {
          try {
            const { useLyrics } = await __vitePreload(async () => {
              const { useLyrics: useLyrics2 } = await import("./index-DSDRDc28.js").then((n) => n.d$);
              return { useLyrics: useLyrics2 };
            }, true ? __vite__mapDeps([0,1,2,3]) : void 0, import.meta.url);
            const { loadLrc } = useLyrics();
            nextSong.lyric = await loadLrc(nextSong.id);
          } catch (error) {
            console.error("加载歌词失败:", error);
          }
        }
        detailedSongs.forEach((song, index) => {
          if (song && startIndex + index < playList.value.length) {
            playList.value[startIndex + index] = song;
          }
        });
        triggerRef(playList);
        if (nextSong) {
          if (nextSong.playMusicUrl) {
            preloadService.load(nextSong);
          }
          if (nextSong.picUrl) {
            preloadCoverImage(nextSong.picUrl, getImgUrl);
          }
        }
      } catch (error) {
        console.error("获取歌曲列表失败:", error);
      }
    };
    const preloadNextSongs = (currentIndex) => {
      if (playList.value.length <= 1) return;
      let nextIndex;
      if (playMode.value === 0) {
        if (currentIndex >= playList.value.length - 1) {
          return;
        }
        nextIndex = currentIndex + 1;
      } else {
        nextIndex = (currentIndex + 1) % playList.value.length;
      }
      const endIndex = Math.min(nextIndex + 2, playList.value.length);
      if (nextIndex < playList.value.length) {
        fetchSongs(nextIndex, endIndex);
        if ((playMode.value === 1 || playMode.value === 2) && nextIndex + 1 >= playList.value.length && playList.value.length > 2) {
          setTimeout(() => {
            fetchSongs(0, 1);
          }, 1e3);
        }
      }
    };
    const shufflePlayList = () => {
      console.log("[PlaylistStore] shufflePlayList called");
      if (playList.value.length === 0) return;
      if (originalPlayList.value.length === 0) {
        console.log("[PlaylistStore] Saving original list, length:", playList.value.length);
        originalPlayList.value = [...playList.value];
      }
      const currentSong = playList.value[playListIndex.value];
      console.log("[PlaylistStore] Current song before shuffle:", currentSong?.name);
      const shuffled = performShuffle([...playList.value], currentSong);
      playList.value = [...shuffled];
      playListIndex.value = 0;
      console.log("[PlaylistStore] List shuffled, new length:", playList.value.length);
      console.log("[PlaylistStore] New first song:", playList.value[0]?.name);
    };
    const restoreOriginalOrder = () => {
      console.log("[PlaylistStore] restoreOriginalOrder called");
      if (originalPlayList.value.length === 0) return;
      const currentSong = playList.value[playListIndex.value];
      console.log("[PlaylistStore] Current song before restore:", currentSong?.name);
      playList.value = [...originalPlayList.value];
      originalPlayList.value = [];
      if (currentSong) {
        const index = playList.value.findIndex((s) => s.id === currentSong.id);
        if (index !== -1) {
          playListIndex.value = index;
        }
      }
      console.log("[PlaylistStore] Original order restored, new index:", playListIndex.value);
    };
    const setPlayList = (list, keepIndex = false, fromIntelligenceMode = false) => {
      if (!fromIntelligenceMode) {
        const intelligenceStore = useIntelligenceModeStore();
        console.log("[PlaylistStore.setPlayList] 检查心动模式状态:", {
          isIntelligenceMode: intelligenceStore.isIntelligenceMode,
          currentPlayMode: playMode.value,
          fromIntelligenceMode
        });
        if (intelligenceStore.isIntelligenceMode) {
          console.log("[PlaylistStore] 退出心动模式，切换播放模式为顺序播放");
          playMode.value = 0;
          intelligenceStore.clearIntelligenceMode(true);
          console.log("[PlaylistStore] 心动模式已退出，新的播放模式:", playMode.value);
        }
      }
      if (list.length > 1) {
        const playerCore2 = usePlayerCoreStore();
        playerCore2.isFmPlaying = false;
      }
      if (list.length === 0) {
        playList.value = [];
        playListIndex.value = 0;
        originalPlayList.value = [];
        return;
      }
      const playerCore = usePlayerCoreStore();
      const { playMusic } = storeToRefs(playerCore);
      if (playMode.value === 2) {
        console.log("随机模式下设置新播放列表，保存原始顺序并洗牌");
        originalPlayList.value = [...list];
        const currentSong = playMusic.value;
        const shuffledList = performShuffle(list, currentSong);
        if (currentSong && currentSong.id) {
          const currentSongIndex = shuffledList.findIndex((song) => song.id === currentSong.id);
          playListIndex.value = currentSongIndex !== -1 ? 0 : keepIndex ? Math.max(0, playListIndex.value) : 0;
        } else {
          playListIndex.value = keepIndex ? Math.max(0, playListIndex.value) : 0;
        }
        playList.value = shuffledList;
      } else {
        console.log("顺序/循环模式下设置新播放列表");
        if (originalPlayList.value.length > 0) {
          originalPlayList.value = [];
        }
        if (!keepIndex) {
          const foundIndex = list.findIndex((item) => item.id === playMusic.value.id);
          playListIndex.value = foundIndex !== -1 ? foundIndex : 0;
        }
        playList.value = list;
      }
    };
    const addToNextPlay = (song) => {
      const list = [...playList.value];
      const currentIndex = playListIndex.value;
      const existingIndex = list.findIndex((item) => item.id === song.id);
      if (existingIndex !== -1) {
        list.splice(existingIndex, 1);
        if (existingIndex <= currentIndex) {
          playListIndex.value = Math.max(0, playListIndex.value - 1);
        }
      }
      const insertIndex = playListIndex.value + 1;
      list.splice(insertIndex, 0, song);
      setPlayList(list, true);
    };
    const removeFromPlayList = (id) => {
      const index = playList.value.findIndex((item) => item.id === id);
      if (index === -1) return;
      const playerCore = usePlayerCoreStore();
      const { playMusic } = storeToRefs(playerCore);
      if (id === playMusic.value.id) {
        nextPlay();
      }
      const newPlayList = [...playList.value];
      newPlayList.splice(index, 1);
      setPlayList(newPlayList);
    };
    const clearPlayAll = async () => {
      const { audioService } = await __vitePreload(async () => {
        const { audioService: audioService2 } = await import("./index-DSDRDc28.js").then((n) => n.dZ);
        return { audioService: audioService2 };
      }, true ? __vite__mapDeps([0,1,2,3]) : void 0, import.meta.url);
      const playerCore = usePlayerCoreStore();
      audioService.pause();
      setTimeout(() => {
        playerCore.playMusic = {};
        playerCore.playMusicUrl = "";
        playList.value = [];
        playListIndex.value = 0;
        originalPlayList.value = [];
        localStorage.removeItem("currentPlayMusic");
        localStorage.removeItem("currentPlayMusicUrl");
      }, 500);
    };
    const togglePlayMode = async () => {
      const wasRandom = playMode.value === 2;
      const wasIntelligence = playMode.value === 3;
      const newMode = wasIntelligence ? 0 : (playMode.value + 1) % 3;
      const isRandom = newMode === 2;
      console.log(`[PlaylistStore] togglePlayMode: ${playMode.value} -> ${newMode}`);
      playMode.value = newMode;
      if (isRandom && !wasRandom && playList.value.length > 0) {
        shufflePlayList();
        console.log("切换到随机模式，洗牌播放列表");
      }
      if (!isRandom && wasRandom) {
        restoreOriginalOrder();
        console.log("切换出随机模式，恢复原始顺序");
      }
      if (wasIntelligence) {
        console.log("退出心动模式");
        const intelligenceStore = useIntelligenceModeStore();
        intelligenceStore.clearIntelligenceMode(true);
      }
    };
    const _nextPlay = async (singleTrackRetryCount = 0) => {
      try {
        if (playList.value.length === 0) {
          return;
        }
        const playerCore = usePlayerCoreStore();
        const sleepTimerStore = useSleepTimerStore();
        if (consecutiveFailCount.value >= MAX_CONSECUTIVE_FAILS) {
          console.error(`[nextPlay] 连续${MAX_CONSECUTIVE_FAILS}首歌曲播放失败，停止播放`);
          getMessage().warning(i18n.global.t("player.consecutiveFailsError"));
          consecutiveFailCount.value = 0;
          playerCore.setIsPlay(false);
          return;
        }
        if (playMode.value === 0 && playListIndex.value >= playList.value.length - 1) {
          if (sleepTimerStore.sleepTimer.type === "end") {
            sleepTimerStore.stopPlayback();
          }
          console.log("[nextPlay] 顺序播放模式：已播放到最后一首，停止播放");
          playerCore.setIsPlay(false);
          const { audioService } = await __vitePreload(async () => {
            const { audioService: audioService2 } = await import("./index-DSDRDc28.js").then((n) => n.dZ);
            return { audioService: audioService2 };
          }, true ? __vite__mapDeps([0,1,2,3]) : void 0, import.meta.url);
          audioService.pause();
          return;
        }
        const currentIndex = playListIndex.value;
        const nowPlayListIndex = (playListIndex.value + 1) % playList.value.length;
        const nextSong = { ...playList.value[nowPlayListIndex] };
        if (singleTrackRetryCount > 0 && !nextSong.playMusicUrl?.startsWith("local://")) {
          nextSong.playMusicUrl = void 0;
          nextSong.expiredAt = void 0;
        }
        console.log(
          `[nextPlay] 尝试播放: ${nextSong.name}, 索引: ${currentIndex} -> ${nowPlayListIndex}, 单曲重试: ${singleTrackRetryCount}/${SINGLE_TRACK_MAX_RETRIES}, 连续失败: ${consecutiveFailCount.value}/${MAX_CONSECUTIVE_FAILS}`
        );
        console.log(
          "[nextPlay] Current mode:",
          playMode.value,
          "Playlist length:",
          playList.value.length
        );
        const success = await playerCore.handlePlayMusic(nextSong, true);
        if (success) {
          consecutiveFailCount.value = 0;
          playListIndex.value = nowPlayListIndex;
          console.log(`[nextPlay] 播放成功，索引已更新为: ${nowPlayListIndex}`);
          console.log(
            "[nextPlay] New current song in list:",
            playList.value[playListIndex.value]?.name
          );
          sleepTimerStore.handleSongChange();
        } else {
          console.error(`[nextPlay] 播放失败: ${nextSong.name}`);
          if (singleTrackRetryCount < SINGLE_TRACK_MAX_RETRIES) {
            console.log(
              `[nextPlay] 单曲重试 ${singleTrackRetryCount + 1}/${SINGLE_TRACK_MAX_RETRIES}`
            );
            setTimeout(() => {
              _nextPlay(singleTrackRetryCount + 1);
            }, 1e3);
          } else {
            consecutiveFailCount.value++;
            console.log(
              `[nextPlay] 单曲重试用尽，连续失败计数: ${consecutiveFailCount.value}/${MAX_CONSECUTIVE_FAILS}`
            );
            if (playList.value.length > 1) {
              playListIndex.value = nowPlayListIndex;
              getMessage().warning(i18n.global.t("player.parseFailedPlayNext"));
              setTimeout(() => {
                _nextPlay(0);
              }, 500);
            } else {
              getMessage().error(i18n.global.t("player.playFailed"));
              playerCore.setIsPlay(false);
            }
          }
        }
      } catch (error) {
        console.error("切换下一首出错:", error);
      }
    };
    const nextPlay = useThrottleFn(_nextPlay, 500);
    const _prevPlay = async () => {
      try {
        if (playList.value.length === 0) {
          return;
        }
        const playerCore = usePlayerCoreStore();
        const currentIndex = playListIndex.value;
        const nowPlayListIndex = (playListIndex.value - 1 + playList.value.length) % playList.value.length;
        const prevSong = { ...playList.value[nowPlayListIndex] };
        console.log(
          `[prevPlay] 尝试播放上一首: ${prevSong.name}, 索引: ${currentIndex} -> ${nowPlayListIndex}`
        );
        let success = false;
        let retryCount = 0;
        const maxRetries = 2;
        while (!success && retryCount < maxRetries) {
          success = await playerCore.handlePlayMusic(prevSong);
          if (!success) {
            retryCount++;
            console.error(`播放上一首失败，尝试 ${retryCount}/${maxRetries}`);
            if (retryCount >= maxRetries) {
              console.error("多次尝试播放失败，将从播放列表中移除此歌曲");
              const newPlayList = [...playList.value];
              newPlayList.splice(nowPlayListIndex, 1);
              if (newPlayList.length > 0) {
                const keepCurrentIndexPosition = true;
                setPlayList(newPlayList, keepCurrentIndexPosition);
                if (newPlayList.length === 1) {
                  playListIndex.value = 0;
                } else {
                  const newPrevIndex = (playListIndex.value - 1 + newPlayList.length) % newPlayList.length;
                  playListIndex.value = newPrevIndex;
                }
                setTimeout(() => {
                  prevPlay();
                }, 300);
                return;
              } else {
                console.error("播放列表为空，停止尝试");
                break;
              }
            }
          }
        }
        if (success) {
          playListIndex.value = nowPlayListIndex;
          console.log(`[prevPlay] 播放成功，索引已更新为: ${nowPlayListIndex}`);
        } else {
          console.error(`[prevPlay] 播放上一首失败，保持当前索引: ${currentIndex}`);
          playerCore.setIsPlay(false);
          getMessage().error(i18n.global.t("player.playFailed"));
        }
      } catch (error) {
        console.error("切换上一首出错:", error);
      }
    };
    const prevPlay = useThrottleFn(_prevPlay, 500);
    const setPlayListDrawerVisible = (value) => {
      playListDrawerVisible.value = value;
    };
    const setPlay = async (song) => {
      try {
        const playerCore = usePlayerCoreStore();
        if (song.expiredAt && song.expiredAt < Date.now()) {
          if (!song.playMusicUrl?.startsWith("local://")) {
            console.info(`歌曲URL已过期，重新获取: ${song.name}`);
            song.playMusicUrl = void 0;
            song.expiredAt = void 0;
          }
        }
        if (playerCore.playMusic.id === song.id && playerCore.playMusic.playMusicUrl === song.playMusicUrl && !song.isFirstPlay) {
          if (playerCore.play) {
            playerCore.setPlayMusic(false);
            const { audioService } = await __vitePreload(async () => {
              const { audioService: audioService2 } = await import("./index-DSDRDc28.js").then((n) => n.dZ);
              return { audioService: audioService2 };
            }, true ? __vite__mapDeps([0,1,2,3]) : void 0, import.meta.url);
            audioService.getCurrentSound()?.pause();
            playerCore.userPlayIntent = false;
          } else {
            playerCore.setPlayMusic(true);
            playerCore.userPlayIntent = true;
            const { audioService } = await __vitePreload(async () => {
              const { audioService: audioService2 } = await import("./index-DSDRDc28.js").then((n) => n.dZ);
              return { audioService: audioService2 };
            }, true ? __vite__mapDeps([0,1,2,3]) : void 0, import.meta.url);
            const sound = audioService.getCurrentSound();
            if (sound) {
              sound.play();
              playerCore.checkPlaybackState(playerCore.playMusic);
            } else {
              console.warn("[PlaylistStore.setPlay] 无可用音频实例，尝试重建播放链路");
              const recoverSong = {
                ...playerCore.playMusic,
                isFirstPlay: true,
                playMusicUrl: playerCore.playMusic.playMusicUrl?.startsWith("local://") ? playerCore.playMusic.playMusicUrl : void 0
              };
              const recovered = await playerCore.handlePlayMusic(recoverSong, true);
              if (!recovered) {
                playerCore.setIsPlay(false);
                getMessage().error(i18n.global.t("player.playFailed"));
              }
            }
          }
          return;
        }
        if (song.isFirstPlay) {
          song.isFirstPlay = false;
        }
        const songIndex = playList.value.findIndex(
          (item) => item.id === song.id && item.source === song.source
        );
        if (songIndex !== -1 && songIndex !== playListIndex.value) {
          console.log("歌曲索引不匹配，更新为:", songIndex);
          playListIndex.value = songIndex;
        }
        const success = await playerCore.handlePlayMusic(song);
        if (success) {
          playerCore.isPlay = true;
          if (songIndex !== -1) {
            setTimeout(() => {
              preloadNextSongs(playListIndex.value);
            }, 3e3);
          }
        }
        return success;
      } catch (error) {
        console.error("设置播放失败:", error);
        return false;
      }
    };
    const initializePlaylist = async () => {
      if (playMode.value === 2 && playList.value.length > 0) {
        if (originalPlayList.value.length === 0) {
          console.log("重启后恢复随机播放模式，重新洗牌播放列表");
          shufflePlayList();
        } else {
          console.log("重启后恢复随机播放模式，播放列表已是洗牌状态");
        }
      }
    };
    return {
      // 状态
      playList,
      playListIndex,
      playMode,
      originalPlayList,
      playListDrawerVisible,
      // Computed
      currentPlayList,
      currentPlayListIndex,
      // Actions
      setPlayList,
      addToNextPlay,
      removeFromPlayList,
      clearPlayAll,
      togglePlayMode,
      shufflePlayList,
      restoreOriginalOrder,
      preloadNextSongs,
      nextPlay,
      prevPlay,
      setPlayListDrawerVisible,
      setPlay,
      initializePlaylist,
      fetchSongs,
      updateSong: (song) => {
        const index = playList.value.findIndex(
          (item) => item.id === song.id && item.source === song.source
        );
        if (index !== -1) {
          playList.value[index] = song;
          playList.value = [...playList.value];
        }
      }
    };
  },
  {
    // 配置 pinia-plugin-persistedstate（精简序列化 + 防抖写入）
    persist: {
      key: "playlist-store",
      storage: debouncedLocalStorage,
      pick: ["playList", "playListIndex", "playMode", "originalPlayList"],
      serializer: {
        serialize: (state) => {
          return JSON.stringify({
            ...state,
            playList: minifySongList(state.playList),
            originalPlayList: minifySongList(state.originalPlayList)
          });
        },
        deserialize: JSON.parse
      }
    }
  }
);
export {
  usePlaylistStore
};
