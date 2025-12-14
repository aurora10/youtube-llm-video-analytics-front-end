import { SET_CUSTOM_VIDEOS } from "./actionTypes";

const initialState = {
    customVideos: [],
};

const videosReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_CUSTOM_VIDEOS:
            return {
                ...state,
                customVideos: action.payload,
            };
        default:
            return state;
    }
};

export default videosReducer;
