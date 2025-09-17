// import { Footer, Header, Sidebar } from "./components";
// import { Outlet } from "react-router-dom";

// const Layout = () => {
//   return (
//     <section>
//       <div className="w-64">
//         <Sidebar />
//       </div>

//       <div className="ml-64">
//         <Header />
//         <main>
//           <Outlet />
//         </main>
//         <Footer />
//       </div>
//     </section>
//   );
// };

// export default Layout;

import { Footer, Header, Sidebar } from "./components";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <section className="flex h-screen overflow-hidden">
      {/* Sidebar - fixed width */}
      <div className="w-64 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="flex-shrink-0">
          <Header />
        </div>
        
        {/* Main content - scrollable */}
        <main className="flex-1 overflow-auto bg-slate-100 p-6">
          <Outlet />
        </main>
        
        {/* Footer */}
        <div className="flex-shrink-0">
          <Footer />
        </div>
      </div>
    </section>
  );
};

export default Layout;