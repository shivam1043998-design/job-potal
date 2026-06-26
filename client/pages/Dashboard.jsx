import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { assets } from "../src/assets/assets";

const Dashboard = () => {
const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      
      {/* Navbar for Recruiter Panel */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200 shadow-lg">
        <div className="px-6 lg:px-10 py-4 flex justify-between items-center">
          
          <img
            onClick={e => navigate('/')}
            className="max-sm:w-32 w-40 cursor-pointer transition-transform duration-300 hover:scale-105"
            src={assets.logo}
            alt=""
          />

          <div className="flex items-center gap-4">
            <p className="max-sm:hidden text-gray-700 font-medium">
              Welcome, <span className="text-blue-600 font-semibold">ShivamGupta</span>
            </p>

            <div className="relative group">
              <div className="relative">
                <img
                  className="w-10 h-10 border-2 border-blue-200 rounded-full shadow-md cursor-pointer object-cover transition-all duration-300 group-hover:border-blue-500 group-hover:shadow-lg"
                  src={assets.company_icon}
                  alt=""
                />

                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>

              <div className="absolute hidden group-hover:block top-0 right-0 z-20 pt-14">
                <ul className="list-none m-0 p-2 min-w-[150px] bg-white rounded-xl border border-gray-200 shadow-2xl overflow-hidden">
                  <li className="py-2 px-3 text-gray-700 hover:bg-red-50 hover:text-red-600 cursor-pointer transition-all duration-200 rounded-lg">
                    Logout
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-start">
        {/* left sidebar with option to add job,manage job , view applications */}
        <div className="inline-block min-h-screen border-r-2">
            <ul className="flex flex-col items-start pt-5 text-gray-800">
                <NavLink className={({isActive})=> `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && 'bg-blue-100 border-r-4 border-blue-500'}`} to={'/dashboard/add-job'}>
                  <img className="min-w-4" src={assets.add_icon} alt="" />
                  <p className='max-sm:hidden'>Add Job</p>
                </NavLink>

                   <NavLink className={({isActive})=> `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && 'bg-blue-100 border-r-4 border-blue-500'}`} to={'/dashboard/manage-jobs'}>
                  <img className="min-w-4" src={assets.home_icon} alt="" />
                  <p className='max-sm:hidden'>Manage Jobs</p>
                </NavLink>

                   <NavLink className={({isActive})=> `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && 'bg-blue-100 border-r-4 border-blue-500'}`} to={'/dashboard/view-applications'}>
                  <img className="min-w-4" className='max-sm:hidden' src={assets.person_tick_icon} alt="" />
                  <p className='max-sm:hidden'>View Applications</p>
                </NavLink>
            </ul>
        </div>

        <div>
            <Outlet/>
        </div>
        
      </div>

     
    </div>
  );
};

export default Dashboard;