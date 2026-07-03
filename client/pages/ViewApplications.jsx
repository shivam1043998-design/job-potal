import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import { assets } from "../src/assets/assets";
import { AppContext } from "../context/App.Context";
import Loading from "../components/Loading";

const ViewApplications = () => {
  const { backendUrl, companyToken } = useContext(AppContext);
  const [openMenu, setOpenMenu] = useState(null);

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const getUserImage = (user) => {
    if (!user?.image) return null;

    if (user.image.includes("default-avatar.png")) {
      return null;
    }

    return user.image;
  };

  const fetchCompanyJobApplications = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(`${backendUrl}/api/company/applicants`, {
        headers: {
          token: companyToken,
        },
      });

      if (data.success) {
        setApplications([...data.applications].reverse());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  //function to update job application status

  const changeJobApplicationStatus = async (id , status) => {

    try {
      const {data} = await axios.post(backendUrl + '/api/company/change-status',
        {id,status},
        {headers:{token:companyToken}}
      )

      if(data.success){
        fetchCompanyJobApplications()
      } else{
        toast.error(data.message)
      }
      
    } catch (error) {

      toast.error(error.message)

    }
    
  }

  useEffect(() => {
    if (companyToken) {
      fetchCompanyJobApplications();
    }
  }, [companyToken]);

  if (loading) return <Loading />;

  const validApplications = applications.filter(
    (item) => item?.jobId && item?.userId
  );

  if (validApplications.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 px-10 py-8 text-center">
          <h2 className="text-xl font-semibold text-gray-800">
            No applications found
          </h2>
          <p className="text-gray-500 mt-2">
            Applications will appear here when candidates apply.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Job Applications
          </h1>
          <p className="text-gray-500 mt-2">
            Manage candidates who applied for your posted jobs.
          </p>
        </div>

        <div className="overflow-x-auto overflow-y-visible bg-white rounded-2xl shadow-xl border border-gray-100">
          <table className="w-full min-w-[900px] text-sm">
            <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <tr>
                <th className="py-4 px-6 text-left font-semibold">#</th>
                <th className="py-4 px-6 text-left font-semibold">Applicant</th>
                <th className="py-4 px-6 text-left font-semibold">Job Title</th>
                <th className="py-4 px-6 text-left font-semibold">Location</th>
                <th className="py-4 px-6 text-left font-semibold">Resume</th>
                <th className="py-4 px-6 text-left font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {validApplications.map((applicant, index) => {
                const user = applicant.userId;
                const job = applicant.jobId;
                const userImage = getUserImage(user);
                const isLastRow = index === validApplications.length - 1;

                return (
                  <tr
                    key={applicant._id || index}
                    className="border-b border-gray-100 text-gray-700 hover:bg-blue-50/60 transition"
                  >
                    <td className="py-5 px-6 font-semibold text-gray-500">
                      {index + 1}
                    </td>

                    <td className="py-5 px-6">
                      <div className="flex items-center gap-4">
                        {userImage ? (
                          <img
                            className="w-12 h-12 rounded-full object-cover border-2 border-blue-100 shadow-sm bg-gray-100"
                            src={userImage}
                            alt={user?.name || "Applicant"}
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-blue-100 border-2 border-blue-200 flex items-center justify-center shadow-sm">
                            <span className="text-blue-700 font-bold text-lg">
                              {user?.name?.charAt(0)?.toUpperCase() || "?"}
                            </span>
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-gray-800">
                            {user?.name || "Unknown User"}
                          </p>
                          <p className="text-xs text-gray-400">
                            {user?.email || "Candidate profile"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-5 px-6">
                      <span className="font-medium text-gray-800">
                        {job?.title || "No title"}
                      </span>
                      <p className="text-xs text-gray-400 mt-1">
                        {job?.category || "No category"}
                      </p>
                    </td>

                    <td className="py-5 px-6">
                      <span className="inline-flex px-3 py-1 rounded-full bg-purple-50 text-purple-600 border border-purple-100 text-xs font-medium">
                        📍 {job?.location || "Not added"}
                      </span>
                    </td>

                    <td className="py-5 px-6">
                      {user?.resume ? (
                        <a
                          href={user.resume}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg border border-blue-100 hover:bg-blue-600 hover:text-white transition"
                        >
                          Resume
                          <img
                            src={assets.resume_download_icon}
                            alt=""
                            className="w-4 h-4"
                          />
                        </a>
                      ) : (
                        <span className="text-gray-400 text-xs">No resume</span>
                      )}
                    </td>

       <td className="py-5 px-6 relative overflow-visible">
  {applicant.status === "Pending" ? (
    <div className="relative inline-block">
      <button
        onClick={() =>
          setOpenMenu(
            openMenu === applicant._id ? null : applicant._id
          )
        }
        className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 text-xl hover:bg-slate-200 hover:text-slate-900 transition shadow-sm"
      >
        ⋯
      </button>

      {openMenu === applicant._id && (
        <div
          className={`absolute right-0 w-44 bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden p-2 ${
            isLastRow ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          <button
            onClick={() => {
              changeJobApplicationStatus(applicant._id, "Accepted");
              setOpenMenu(null);
            }}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-green-700 hover:bg-green-50 transition"
          >
            <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
              ✓
            </span>
            Accept
          </button>

          <button
            onClick={() => {
              changeJobApplicationStatus(applicant._id, "Rejected");
              setOpenMenu(null);
            }}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition"
          >
            <span className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
              ✕
            </span>
            Reject
          </button>
        </div>
      )}
    </div>
  ) : (
    <span
      className={`inline-flex px-4 py-2 rounded-full text-xs font-semibold border ${
        applicant.status === "Accepted"
          ? "bg-green-50 text-green-700 border-green-200"
          : "bg-red-50 text-red-600 border-red-200"
      }`}
    >
      {applicant.status}
    </span>
  )}
</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewApplications;