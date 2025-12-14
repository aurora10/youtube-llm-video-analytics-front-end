import "./App.css";
import Header from "./components/Header";
import RecommendedVideos from "./components/RecommendedVideos";
import Sidebar from "./components/Sidebar";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import SearchPage from "./components/SearchPage";
import { ThemeProvider, createMuiTheme } from "@material-ui/core/styles";
import { Paper } from "@material-ui/core";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

//redux
import { Provider } from "react-redux";
import store from "./store/store";

function App() {
  const myTheme = useContext(ThemeContext);

  const theme = createMuiTheme({
    palette: {
      type: myTheme.darkMode ? "dark" : "light",
      primary: {
        main: "#FF8C00", // Requested Orange
      },
      secondary: {
        main: "#FF8C00",
      },
      background: {
        default: myTheme.darkMode ? "#181818" : "#f9f9f9",
        paper: myTheme.darkMode ? "#202020" : "#ffffff",
      },
    },
    overrides: {
      MuiButton: {
        root: {
          textTransform: "none", // More like YouTube
        },
      },
    },
  });

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <Paper style={{ height: "100vh" }}>
          <div className="App">
            <Router>
              <Header />
              <Switch>
                <Route exact path="/">
                  <div className="app__page">
                    <Sidebar />
                    <RecommendedVideos />
                  </div>
                </Route>
                <Route exact path="/search">
                  <div className="app__page">
                    <Sidebar />
                    <SearchPage />
                  </div>
                </Route>
                <Route path="/search/:searchTerm">
                  <div className="app__page">
                    <Sidebar />
                    <SearchPage />
                  </div>
                </Route>
              </Switch>
            </Router>
          </div>
        </Paper>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
