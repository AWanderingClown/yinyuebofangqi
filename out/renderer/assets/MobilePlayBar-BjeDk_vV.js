import { e as useSwipe } from "./index-BNXnjlfp.js";
import { _ as _sfc_main$1 } from "./MusicFullWrapper.vue_vue_type_script_setup_true_lang-DUDL-5Fp.js";
import { aD as usePlayerStore, dB as playMusic, bE as __unplugin_components_1, dG as artistList, bF as __unplugin_components_2, dI as textColors, aA as _export_sfc } from "./index-DSDRDc28.js";
import { b as defineComponent, i as inject, I as useSettingsStore, f as watch, k as onMounted, q as openBlock, y as createElementBlock, B as unref, z as createBaseVNode, v as createVNode, g as getImgUrl, x as withCtx, A as toDisplayString, M as Fragment, N as renderList, E as normalizeClass, D as createCommentVNode, L as normalizeStyle, X as setAnimationClass, c as computed, r as ref } from "./index-mb1Yx6Tr.js";
import "./index-BKk1iLUP.js";
import "./playlist-BilFLD_G.js";
import "./home-BULSa1uh.js";
const _hoisted_1 = {
  key: 0,
  class: "mobile-mini-controls"
};
const _hoisted_2 = { class: "mini-song-text" };
const _hoisted_3 = { class: "mini-song-title" };
const _hoisted_4 = { class: "mini-playback-controls" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "MobilePlayBar",
  setup(__props) {
    const shouldShowMobileMenu = inject("shouldShowMobileMenu");
    const playerStore = usePlayerStore();
    const settingsStore = useSettingsStore();
    const play = computed(() => playerStore.isPlay);
    const background = ref("#000");
    function handleNext() {
      playerStore.nextPlay();
    }
    function handlePrev() {
      playerStore.prevPlay();
    }
    const MusicFullRef = ref(null);
    const setMusicFull = () => {
      playerStore.setMusicFull(!playerStore.musicFull);
      if (playerStore.musicFull) {
        settingsStore.showArtistDrawer = false;
      }
    };
    watch(
      () => playerStore.musicFull,
      (_newVal) => {
      }
    );
    const openPlayListDrawer = () => {
      playerStore.setPlayListDrawerVisible(true);
    };
    const playMusicEvent = async () => {
      try {
        playerStore.setPlay(playMusic.value);
      } catch (error) {
        console.error("播放出错:", error);
        playerStore.nextPlay();
      }
    };
    const playBarRef = ref(null);
    onMounted(() => {
      if (playBarRef.value) {
        const { direction } = useSwipe(playBarRef, {
          onSwipeEnd: () => {
            if (direction.value === "left") handleNext();
            if (direction.value === "right") handlePrev();
          },
          threshold: 30
        });
      }
    });
    watch(
      () => playerStore.playMusic,
      async () => {
        background.value = playMusic.value.backgroundColor;
      },
      { immediate: true, deep: true }
    );
    return (_ctx, _cache) => {
      const _component_n_image = __unplugin_components_1;
      const _component_n_ellipsis = __unplugin_components_2;
      return openBlock(), createElementBlock("div", {
        ref_key: "playBarRef",
        ref: playBarRef,
        class: normalizeClass(["mobile-play-bar", [
          unref(setAnimationClass)("animate__fadeInUp"),
          unref(playerStore).musicFull ? "play-bar-expanded" : "play-bar-mini",
          unref(shouldShowMobileMenu) ? "is-menu-show" : "is-menu-hide"
        ]]),
        style: normalizeStyle({
          color: unref(playerStore).musicFull ? unref(textColors).theme === "dark" ? "#ffffff" : "#ffffff" : unref(settingsStore).theme === "dark" ? "#ffffff" : "#000000"
        })
      }, [
        !unref(playerStore).musicFull ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createBaseVNode("div", {
            class: "mini-song-info",
            onClick: setMusicFull
          }, [
            createVNode(_component_n_image, {
              src: unref(getImgUrl)(unref(playMusic)?.picUrl, "100y100"),
              class: "mini-song-cover",
              lazy: "",
              "preview-disabled": ""
            }, null, 8, ["src"]),
            createBaseVNode("div", _hoisted_2, [
              createVNode(_component_n_ellipsis, { "line-clamp": "1" }, {
                default: withCtx(() => [
                  createBaseVNode("span", _hoisted_3, toDisplayString(unref(playMusic).name), 1),
                  _cache[1] || (_cache[1] = createBaseVNode("span", { class: "mx-2 text-gray-500 dark:text-gray-400" }, "-", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(artistList), (artists, artistsindex) => {
                    return openBlock(), createElementBlock("span", {
                      class: "mini-song-artist",
                      key: artistsindex
                    }, toDisplayString(artists.name) + toDisplayString(artistsindex < unref(artistList).length - 1 ? " / " : ""), 1);
                  }), 128))
                ]),
                _: 1
              })
            ])
          ]),
          createBaseVNode("div", _hoisted_4, [
            createBaseVNode("div", {
              class: "mini-control-btn play",
              onClick: playMusicEvent
            }, [
              createBaseVNode("i", {
                class: normalizeClass(["iconfont icon", play.value ? "icon-stop" : "icon-play"])
              }, null, 2)
            ]),
            createBaseVNode("i", {
              class: "iconfont icon-list mini-list-icon",
              onClick: openPlayListDrawer
            })
          ])
        ])) : createCommentVNode("", true),
        createVNode(_sfc_main$1, {
          ref_key: "MusicFullRef",
          ref: MusicFullRef,
          modelValue: unref(playerStore).musicFull,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(playerStore).musicFull = $event),
          background: background.value
        }, null, 8, ["modelValue", "background"])
      ], 6);
    };
  }
});
const MobilePlayBar = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7045e3f2"]]);
export {
  MobilePlayBar as default
};
