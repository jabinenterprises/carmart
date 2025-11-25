import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout";
import Homepage from "./pages/Homepage";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetail";
// import CarDetails from "./pages/"
import About from "./pages/About";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { useSettings } from "@/components/hooks/useSettings";

const App = () => {
  const { settings } = useSettings();
  useEffect(() => {
    const fetchMetaDescription = async () => {
      const metaDescription = document.querySelector(
        'meta[name="description"]'
      );

      if (metaDescription) {
        metaDescription.setAttribute("content", settings?.description);
      }
    };

    fetchMetaDescription();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/*"
          element={
            <SiteLayout>
              <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/cars" element={<Cars />} />
                <Route path="/car/:id" element={<CarDetails />} />
                <Route path="/about" element={<About />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </SiteLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
