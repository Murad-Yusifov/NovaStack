import { Outlet } from "react-router";

const DashboardLayout = () => {
  return (
    <div className=' '>
       <header>
        Header
       </header>
       <div>Side bar</div>
       <Outlet/>
       <footer>
        Footer
       </footer>
    </div>
  );
};

export default  DashboardLayout;