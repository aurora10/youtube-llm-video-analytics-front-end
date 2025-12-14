import { SET_TRUE, SET_FALSE } from "./actionTypes";

export const setLoadingTrue = () => ({
  type: SET_TRUE,
});
export const setLoadingFalse = () => ({
  type: SET_FALSE,
});

export const setCustomVideos = (videos) => ({
  type: "SET_CUSTOM_VIDEOS",
  payload: videos,
});
