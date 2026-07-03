import moment from "moment";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/App.Context";
import axios from "axios";
import { toast } from "react-toastify";
import Loading from "../components/Loading";

const ManageJobs = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState(false);

  const { backendUrl, companyToken } = useContext(AppContext);

  const fetchCompanyJobs = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/company/list-jobs", {
        headers: { token: companyToken },
      });

      if (data.success) {
        setJobs(data.jobsData.reverse());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const changeJobVisibility = async (id) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/company/change-visibility",
        { id },
        { headers: { token: companyToken } }
      );

      if (data.success) {
        toast.success(data.message);
        fetchCompanyJobs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (companyToken) {
      fetchCompanyJobs();
    }
  }, [companyToken]);

  return jobs ? jobs.length === 0 ? (<div className="flex items-center justify-center"> 
    <p> No jobs Available or posted</p>
  </div>) : (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 mb-8 shadow-2xl">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/20 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-cyan-300/20 rounded-full blur-2xl"></div>

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <p className="inline-flex px-4 py-1 rounded-full bg-white/20 text-white text-sm font-semibold mb-4">
                Recruiter Dashboard
              </p>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white">
                Manage Jobs
              </h1>
              <p className="text-blue-100 mt-2">
                View, control visibility, and manage your posted jobs.
              </p>
            </div>

            <button
              onClick={() => navigate("/dashboard/add-job")}
              className="px-6 py-3 rounded-2xl bg-white text-indigo-700 font-bold shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
            >
              + Add New Job
            </button>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-xl rounded-[2rem] border border-white shadow-[0_25px_80px_rgba(37,99,235,0.18)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="py-5 px-6 text-left max-sm:hidden">#</th>
                  <th className="py-5 px-6 text-left">Job Title</th>
                  <th className="py-5 px-6 text-left max-sm:hidden">Date</th>
                  <th className="py-5 px-6 text-left max-sm:hidden">
                    Location
                  </th>
                  <th className="py-5 px-6 text-center">Applicants</th>
                  <th className="py-5 px-6 text-center">Visible</th>
                </tr>
              </thead>

              <tbody>
                {jobs.map((job, index) => (
                  <tr
                    key={job._id || index}
                    className="border-b border-slate-100 text-slate-700 hover:bg-indigo-50/70 transition"
                  >
                    <td className="py-5 px-6 font-semibold text-slate-400 max-sm:hidden">
                      {index + 1}
                    </td>

                    <td className="py-5 px-6">
                      <p className="font-bold text-slate-800">{job.title}</p>
                      <p className="text-xs text-slate-400 mt-1">
                        {job.category || "Job category"}
                      </p>
                    </td>

                    <td className="py-5 px-6 max-sm:hidden">
                      {moment(job.date).format("ll")}
                    </td>

                    <td className="py-5 px-6 max-sm:hidden">
                      <span className="inline-flex px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-100 text-xs font-semibold">
                        📍 {job.location}
                      </span>
                    </td>

                    <td className="py-5 px-6 text-center">
                      <span className="inline-flex items-center justify-center min-w-10 h-10 px-3 rounded-full bg-blue-50 text-blue-700 border border-blue-100 font-bold">
                        {job.applicants}
                      </span>
                    </td>

                    <td className="py-5 px-6 text-center">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={job.visible}
                          onChange={() => changeJobVisibility(job._id)}
                          className="sr-only peer"
                        />
                        <div className="w-12 h-7 bg-slate-200 rounded-full peer peer-checked:bg-gradient-to-r peer-checked:from-blue-600 peer-checked:to-indigo-600 after:content-[''] after:absolute after:top-1 after:left-1 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow-md after:transition-all peer-checked:after:translate-x-5"></div>
                      </label>
                    </td>
                  </tr>
                ))}

                {jobs.length === 0 && (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-slate-500">
                      No jobs found. Add your first job posting.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  ) : <Loading/>
};

export default ManageJobs;