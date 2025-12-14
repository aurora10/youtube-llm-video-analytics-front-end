import React from "react";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
  sidebarRow: {
    display: "flex",
    alignItems: "center",
    padding: "10px 20px",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: theme.palette.action.hover,
    },
  },
  sidebarRow__selected: {
    backgroundColor: theme.palette.action.selected,
    "& > h2": {
      fontWeight: "bold",
    },
    "& > .MuiSvgIcon-root": {
      color: theme.palette.primary.main, // Orange
    },
    "& > h2": {
      color: theme.palette.text.primary,
    }
  },
  sidebarRow__icon: {
    color: theme.palette.text.secondary,
    fontSize: "large !important",
  },
  sidebarRow__title: {
    flex: 1,
    marginLeft: "20px",
    fontSize: "14px",
    fontWeight: 500,
    color: theme.palette.text.primary,
  },
}));

const SidebarRow = ({ selected, Icon, title }) => {
  const classes = useStyles();
  return (
    <div className={`${classes.sidebarRow} ${selected && classes.sidebarRow__selected}`}>
      <Icon className={classes.sidebarRow__icon} />
      <h2 className={classes.sidebarRow__title}>{title}</h2>
    </div>
  );
};

export default SidebarRow;
