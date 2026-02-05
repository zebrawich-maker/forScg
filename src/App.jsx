import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/header/Header";
import Footer from "./components/layout/footer/Footer";
import Home from "./pages/home/Home";
import ArticleList from "./pages/articles/ArticleList";
import ArticleDetail from "./pages/articles/ArticleDetail";
import { ModeProvider } from "./contexts/ModeContext";

function App() {
  const [deviceMode, setDeviceMode] = useState("auto"); // "auto"|"desktop"|"mobile"
  const [sizeMode, setSizeMode] = useState("large"); // "large"|"compact"

  return (
    <>
      <ModeProvider>
        <Header
          device={deviceMode}
          size={sizeMode}
          onChangeDevice={setDeviceMode}
          onChangeSize={setSizeMode}
        />
        <main className="content-wrapper ">
          <div className="content-inner">
            <Routes>
              <Route
                path="/"
                element={<Home device={deviceMode} size={sizeMode} />}
              />

              <Route
                path="/articles"
                element={<ArticleList device={deviceMode} size={sizeMode} />}
              />

              <Route
                path="/articles/:slug"
                element={<ArticleDetail device={deviceMode} size={sizeMode} />}
              />
            </Routes>
          </div>
        </main>
        <section className="fabric-section"></section>
        <Footer />
      </ModeProvider>
    </>
  );
}

export default App;
