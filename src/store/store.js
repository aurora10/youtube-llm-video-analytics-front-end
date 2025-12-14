import { createStore, combineReducers } from "redux";

import loadingReducer from "./loadingReducer";
import videosReducer from "./videosReducer";

const rootReducer = combineReducers({
  loading: loadingReducer,
  videos: videosReducer
});

const store = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;
