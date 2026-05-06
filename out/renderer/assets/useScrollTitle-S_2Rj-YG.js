import { df as useNavTitleStore } from "./index-DSDRDc28.js";
import { k as onMounted, Z as isRef, f as watch, H as onUnmounted } from "./index-mb1Yx6Tr.js";
function useScrollTitle(title, titleEl) {
  const store = useNavTitleStore();
  let observer = null;
  const setupObserver = (el) => {
    observer?.disconnect();
    observer = new IntersectionObserver(([entry]) => store.setVisible(!entry.isIntersecting), {
      threshold: 0,
      rootMargin: "-56px 0px 0px 0px"
    });
    observer.observe(el);
  };
  onMounted(() => {
    store.setTitle(isRef(title) ? title.value : title);
    if (titleEl.value) {
      setupObserver(titleEl.value);
    }
  });
  if (isRef(title)) {
    watch(title, (v) => store.setTitle(v));
  }
  watch(titleEl, (el) => {
    if (el) setupObserver(el);
  });
  onUnmounted(() => {
    observer?.disconnect();
    store.clear();
  });
}
export {
  useScrollTitle as u
};
