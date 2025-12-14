import React, { useState, useEffect } from "react";
import VideoCard from "./VideoCard";
import { makeStyles } from "@material-ui/core/styles";
import axios from "axios";
import { useSelector } from "react-redux";

const useStyles = makeStyles((theme) => ({
  rVideos: {
    flex: 0.85,
    [theme.breakpoints.between("sm", "md")]: {
      flex: 0.95,
    },
    backgroundColor: theme.palette.background.default,
    padding: "40px 20px",
    paddingBottom: 0,
    "& a": {
      textDecoration: "none",
      color: theme.palette.text.primary,
    },
  },
  heading: {
    marginLeft: "5px",
    marginBottom: "20px",
    color: theme.palette.text.primary,
    fontSize: "2em",
  },
  videos: {
    display: "flex",
    flexWrap: "wrap",
  },
}));

const RecommendedVideos = () => {
  const classes = useStyles();
  const [videos, setVideos] = useState([]);
  const customVideos = useSelector((state) => state.videos.customVideos);

  useEffect(() => {
    axios.get("http://localhost:5000/recommended_videos").then((res) => {
      setVideos(res.data);
    });
  }, []);

  const allVideos = [...customVideos, ...videos];

  return (
    <div className={classes.rVideos}>
      {/* <h2 className={classes.heading}>Recommended videos</h2> */}
      <div className={classes.videos}>
        {allVideos.map((video, index) => (
          <a href={video.href} key={index}>
            <VideoCard
              title={video.title}
              channel={video.channel}
              channelImage={video.channelImage}
              image={video.image}
              timestamp={video.timestamp}
              views={video.views}
            />
          </a>
        ))}
      </div>
    </div>
  );
};

export default RecommendedVideos;
