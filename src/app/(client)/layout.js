import Footer from "@/components/Footer";
import Navbar from "@/components/UserLayout/Navbar";
import { PageTransition } from "@/components/Motion/MotionPrimitives";
import React from "react";

const ClientLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
        <PageTransition>{children}</PageTransition>
      </div>
      <Footer />
    </div>
  );
};

export default ClientLayout;
