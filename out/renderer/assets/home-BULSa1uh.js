import { r as request } from "./index-DSDRDc28.js";
import "./index-mb1Yx6Tr.js";
import "./playlist-BilFLD_G.js";
import "./home-BULSa1uh.js";
const getHotSinger = (params) => {
  return request.get("/top/artists", { params });
};
const getSearchKeyword = () => {
  return request.get("/search/default");
};
const getHotSearch = () => {
  return request.get("/search/hot/detail");
};
const getPlaylistCategory = () => {
  return request.get("/playlist/catlist");
};
const getRecommendMusic = (params) => {
  return request.get("/personalized/newsong", { params });
};
const getDayRecommend = () => {
  return request.get("/recommend/songs");
};
const getNewAlbum = () => {
  return request.get("/album/newest");
};
const getBanners = (type = 0) => {
  return request.get("/banner", { params: { type } });
};
const getPersonalizedPlaylist = (limit = 30) => {
  return request.get("/personalized", { params: { limit } });
};
const getPersonalFM = () => {
  return request.get("/personal_fm");
};
const getPrivateContent = () => {
  return request.get("/personalized/privatecontent");
};
const getPersonalizedMV = () => {
  return request.get("/personalized/mv");
};
const getTopAlbum = (params) => {
  return request.get("/top/album", { params });
};
const getPersonalizedDJ = () => {
  return request.get("/personalized/djprogram");
};
export {
  getBanners,
  getDayRecommend,
  getHotSearch,
  getHotSinger,
  getNewAlbum,
  getPersonalFM,
  getPersonalizedDJ,
  getPersonalizedMV,
  getPersonalizedPlaylist,
  getPlaylistCategory,
  getPrivateContent,
  getRecommendMusic,
  getSearchKeyword,
  getTopAlbum
};
