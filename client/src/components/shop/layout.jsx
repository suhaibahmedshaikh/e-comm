import { Outlet } from "react-router";
import ShopHeader from "./header";

const ShopLayout = () => {
  return (
    <div className="flex flex-col bg-white overflow-hidden">
      {/* Common Header */}
      <ShopHeader />
      <main className="w-full flex flex-col">
        <Outlet />
      </main>
    </div>
  );
};

export default ShopLayout;
