import React, { useState, useEffect } from "react";
import TuneOutlinedIcon from "@material-ui/icons/TuneOutlined";
import ChannelRow from "./ChannelRow";
import VideoRow from "./VideoRow";
import axios from "axios";
import { useParams } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";

//redux
import { useSelector, useDispatch } from "react-redux";
import { setLoadingFalse, setLoadingTrue } from "../store/actions";

const useStyles = makeStyles((theme) => ({
  searchPage: {
    flex: 1,
    background: theme.palette.background.default,
    padding: "20px",
    "& a": {
      textDecoration: "none",
      color: theme.palette.text.primary,
    },
    "& hr": {
      height: "1px",
      border: 0,
      background: theme.palette.grey[600],
      marginTop: "10px",
      marginBottom: "10px",
    },
  },
  filter: {
    display: "flex",
    alignItems: "center",
    color: theme.palette.text.primary,
    fontSize: "0.5rem",
    cursor: "pointer",
    "& h2": {
      marginLeft: "10px",
    },
  },
  filterOptions: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    marginTop: "10px",
    "& select": {
      padding: "5px",
      borderRadius: "4px",
    }
  }
}));

const SearchPage = () => {
  const classes = useStyles();
  const { searchTerm } = useParams();
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Filter states
  const [order, setOrder] = useState('relevance');
  const [videoDuration, setVideoDuration] = useState('any');
  const [publishedAfter, setPublishedAfter] = useState('');

  const loading = useSelector((state) => state.loading);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        dispatch(setLoadingTrue());
        const params = {
          q: searchTerm,
          order,
          videoDuration
        };

        // Only add publishedAfter if it's set (simple logic for now, could be improved)
        if (publishedAfter) {
          // Calculate date based on selection (e.g., last hour, today, etc.)
          // For simplicity, we'll just pass it if it's a valid ISO string or handle it in backend
          // But here we might want to map "today" to actual date.
          // Let's keep it simple and just pass the value if it was a date picker, 
          // but for a dropdown "Last hour", "Today", etc., we need to calculate.

          const now = new Date();
          let date = new Date();

          if (publishedAfter === 'today') {
            date.setHours(0, 0, 0, 0);
          } else if (publishedAfter === 'week') {
            date.setDate(date.getDate() - 7);
          } else if (publishedAfter === 'month') {
            date.setMonth(date.getMonth() - 1);
          }

          if (publishedAfter !== '') {
            params.publishedAfter = date.toISOString();
          }
        }

        const response = await axios.get("http://localhost:8000/api/search", { params });
        setChannel(response.data.channel_row);
        setVideos(response.data.video_rows);
        dispatch(setLoadingFalse());
      } catch (error) {
        console.error("Error fetching videos:", error);
        dispatch(setLoadingFalse());
      }
    };

    if (searchTerm) {
      fetchVideos();
    }
  }, [searchTerm, order, videoDuration, publishedAfter, dispatch]);

  return (
    <div className={classes.searchPage}>
      <div className={classes.filter} onClick={() => setShowFilters(!showFilters)}>
        <TuneOutlinedIcon />
        <h2>FILTERS</h2>
      </div>

      {showFilters && (
        <div className={classes.filterOptions}>
          <select value={order} onChange={(e) => setOrder(e.target.value)}>
            <option value="relevance">Relevance</option>
            <option value="date">Upload Date</option>
            <option value="viewCount">View Count</option>
            <option value="rating">Rating</option>
          </select>

          <select value={videoDuration} onChange={(e) => setVideoDuration(e.target.value)}>
            <option value="any">Any Duration</option>
            <option value="short">Short (&lt; 4 min)</option>
            <option value="medium">Medium (4-20 min)</option>
            <option value="long">Long (&gt; 20 min)</option>
          </select>

          <select value={publishedAfter} onChange={(e) => setPublishedAfter(e.target.value)}>
            <option value="">Any Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      )}

      <hr />

      {channel && channel.channel && (
        <a href={channel.href}>
          <ChannelRow
            image={channel.image}
            channel={channel.channel}
            verified={channel.verified}
            subs={channel.subs}
            noOfVideos={channel.noOfVideos}
            description={channel.description}
          />
        </a>
      )}
      <hr />
      {videos.map((video, index) => (
        <a href={video.href} key={index}>
          <VideoRow
            views={video.views}
            channelImg={video.channelImg}
            description={video.description}
            timestamp={video.timestamp}
            channel={video.channel}
            title={video.title}
            image={video.image}
          />
        </a>
      ))}
    </div>
  );
};

export default SearchPage;

