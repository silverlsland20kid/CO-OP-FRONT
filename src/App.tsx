// import "./App.scss";
// import { SignupForm } from "@/components/template/signup-form";
// import ProductSkeletonPage from "@/pages/ProductSkeletonPage";

// function App() {
//   return (
//     <>
//       <SignupForm />
//       <ProductSkeletonPage />
//     </>
//   );
// }

// export default App;

import React, { useEffect, useState } from "react";
import ProductSkeletonPage from "@/pages/ProductSkeletonPage";
import ProductPage from "@/pages/ProductPage";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 연습용: 1초 후에 로딩 완료
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <ProductSkeletonPage />;
  return <ProductPage />;
}
