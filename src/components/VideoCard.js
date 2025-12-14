import React from "react";
import Avatar from "@material-ui/core/Avatar";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
  videoCard: {
    marginBottom: "40px",
    width: "290px",
    cursor: "pointer",
  },
  videoCard__thumbnail: {
    height: "160px",
    width: "100%", // Responsive width
    objectFit: "cover",
    borderRadius: "12px", // Rounded corners like modern YouTube
    "&:hover": {
      transition: "transform 0.2s ease-in-out",
      transform: "scale(1.02)",
    }
  },
  videoCard__info: {
    display: "flex",
    marginTop: "12px",
    paddingRight: "30px",
  },
  videoCard__text: {
    marginLeft: "12px",
    "& > h4": {
      fontSize: "16px",
      marginBottom: "4px",
      marginTop: "0px",
      color: theme.palette.text.primary,
      lineHeight: "1.4",
      fontWeight: 600,
    },
    "& > p": {
      fontSize: "14px",
      margin: "0px",
      color: theme.palette.text.secondary,
    },
  },
  videoCard__avatar: {
    height: "36px !important",
    width: "36px !important",
  },
}));

const VideoCard = ({
  image,
  title,
  channel,
  views,
  timestamp,
  channelImage,
}) => {
  const classes = useStyles();

  return (
    <div className={classes.videoCard}>
      <img className={classes.videoCard__thumbnail} src={image} alt="" />
      <div className={classes.videoCard__info}>
        <Avatar
          className={classes.videoCard__avatar}
          alt={channel}
          src={channelImage}
        />
        <div className={classes.videoCard__text}>
          <h4>{title}</h4>
          <p>{channel}</p>
          <p>
            {views} • {timestamp}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
