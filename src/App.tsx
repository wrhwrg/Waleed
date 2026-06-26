import React, { useState } from "react";
import { defaultLandingPageData } from "./defaultData";
import { LandingPageData } from "./types";
import ProductLandingPage from "./components/ProductLandingPage";

export default function App() {
  const [data] = useState<LandingPageData>(defaultLandingPageData);

  return (
    <div className="min-h-screen bg-white text-[#1F1F1F]">
      <ProductLandingPage data={data} isMobileView={false} />
    </div>
  );
}

