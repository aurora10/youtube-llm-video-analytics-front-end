import React, { useState, useEffect } from "react";
import SidebarRow from "./SidebarRow";
import HomeIcon from "@material-ui/icons/Home";
import WhatshotIcon from "@material-ui/icons/Whatshot";
import SubscriptionsIcon from "@material-ui/icons/Subscriptions";
import VideLibraryIcon from "@material-ui/icons/VideoLibrary";
import HistoryIcon from "@material-ui/icons/History";
import OndemanVideoIcon from "@material-ui/icons/OndemandVideo";
import WatchLaterIcon from "@material-ui/icons/WatchLater";
import ThumbsUpAltOutlinedIcon from "@material-ui/icons/ThumbsUpDownOutlined";
import ExpandMoreOutlinedIcon from "@material-ui/icons/ExpandMoreOutlined";
import DeleteIcon from "@material-ui/icons/Delete";
import CsvUploader from "./CsvUploader";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setCustomVideos, setLoadingTrue, setLoadingFalse } from "../store/actions";

import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
  sidebar: {
    flex: 0.15,
    // [theme.breakpoints.between("sm", "md")]: {
    [theme.breakpoints.down("sm")]: {
      flex: 0.05,
    },
    // marginRight: "10px",
    backgroundColor: theme.palette.background.paper,
  },
  sidebarHR: {
    height: "1px",
    border: "0px",
    backgroundColor: theme.palette.grey[300],
    marginTop: "10px",
    marginBottom: "10px",
  },
}));

const Sidebar = () => {
  const classes = useStyles();
  const dispatch = useDispatch();

  const [showMore, setShowMore] = useState(false);

  // Load persisted videos on mount
  useEffect(() => {
    const persistedVideos = localStorage.getItem("customVideos");
    if (persistedVideos) {
      try {
        const videos = JSON.parse(persistedVideos);
        if (Array.isArray(videos) && videos.length > 0) {
          dispatch(setCustomVideos(videos));
        }
      } catch (e) {
        console.error("Failed to parse persisted videos", e);
      }
    }
  }, [dispatch]);

  const handleCsvUpload = async (videoIds) => {
    if (!videoIds || videoIds.length === 0) {
      alert("No valid YouTube URLs or IDs found in the CSV file.");
      return;
    }

    try {
      dispatch(setLoadingTrue());
      const response = await axios.post("http://localhost:8000/api/resolve_videos", { video_ids: videoIds });
      dispatch(setCustomVideos(response.data));

      // Persist to localStorage
      localStorage.setItem("customVideos", JSON.stringify(response.data));

      dispatch(setLoadingFalse());
      alert(`Loaded ${response.data.length} videos from CSV!`);
    } catch (error) {
      console.error("Error resolving videos:", error);
      dispatch(setLoadingFalse());
      alert("Error loading videos.");
    }
  };

  const handleRemoveResults = () => {
    localStorage.removeItem("customVideos");
    dispatch(setCustomVideos([]));
    alert("Results removed");
  };

  return (
    <div className={classes.sidebar}>
      <SidebarRow selected Icon={HomeIcon} title="Home" />
      <hr className={classes.sidebarHR} />
      <CsvUploader onUpload={handleCsvUpload} />
      <div onClick={handleRemoveResults}>
        <SidebarRow Icon={DeleteIcon} title="Remove Results" />
      </div>
      <hr className={classes.sidebarHR} />
    </div>
  );
};

export default Sidebar;
