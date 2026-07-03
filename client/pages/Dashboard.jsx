import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { assets } from "../src/assets/assets";
import { useContext, useEffect } from "react";
import { AppContext } from "../context/App.Context";

const Dashboard = () => {
  const navigate = useNavigate();
  const { companyData, setCompanyData, setCompanyToken } =
    useContext(AppContext);

  const logout = () => {
    setCompanyToken(null);
    localStorage.removeItem("companyToken");
    setCompanyData(null);
    navigate("/");
  };

  useEffect(() => {
    if (companyData) {
      navigate("/dashboard/manage-jobs");
    }
  }, [companyData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="h-20 px-5 lg:px-10 flex justify-between items-center">
          <img
            onClick={() => navigate("/")}
            className="w-36 sm:w-40 cursor-pointer transition-transform duration-300 hover:scale-105"
            src={assets.logo}
            alt="Logo"
          />

          {companyData && (
            <div className="flex items-center gap-4">
              <p className="max-sm:hidden text-slate-600 font-medium">
                Welcome,{" "}
                <span className="text-indigo-600 font-bold">
                  {companyData.name}
                </span>
              </p>

              <div className="relative group">
                <img
                  className="w-11 h-11 rounded-full border-2 border-indigo-200 shadow-md cursor-pointer object-cover transition-all duration-300 group-hover:border-indigo-500"
                  src={companyData.image}
                  alt="Company"
                />

                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>

                <div className="absolute hidden group-hover:block right-0 top-0 pt-14 z-50">
                  <ul className="w-40 bg-white rounded-2xl border border-slate-100 shadow-2xl p-2">
                    <li
                      onClick={logout}
                      className="px-4 py-3 rounded-xl text-slate-700 hover:bg-red-50 hover:text-red-600 cursor-pointer font-medium transition"
                    >
                      Logout
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Dashboard Body */}
      <div className="flex w-full">
        {/* Sidebar */}
        <aside className="w-20 sm:w-64 min-h-[calc(100vh-80px)] bg-white/90 backdrop-blur-xl border-r border-slate-200 shadow-lg flex-shrink-0">
          <ul className="flex flex-col gap-3 p-3 sm:p-4">
            <NavLink
              to="/dashboard/add-job"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 sm:px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              <img className="w-5 h-5 shrink-0" src={assets.add_icon} alt="" />
              <span className="max-sm:hidden">Add Job</span>
            </NavLink>

            <NavLink
              to="/dashboard/manage-jobs"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 sm:px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              <img className="w-5 h-5 shrink-0" src={assets.home_icon} alt="" />
              <span className="max-sm:hidden">Manage Jobs</span>
            </NavLink>

            <NavLink
              to="/dashboard/view-applications"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 sm:px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              <img
                className="w-5 h-5 shrink-0"
                src={assets.person_tick_icon}
                alt=""
              />
              <span className="max-sm:hidden">View Applications</span>
            </NavLink>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 overflow-x-hidden p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;