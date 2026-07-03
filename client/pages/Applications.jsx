import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { assets, jobsApplied } from "../src/assets/assets";
import moment from "moment";
import { useContext } from "react";
import { AppContext } from "../context/App.Context";
import { useUser , useAuth } from "@clerk/clerk-react";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";

const Applications = () => {
  const {user} = useUser()
  const {getToken} = useAuth()

  const [isEdit, setIsEdit] = useState(false);
  const [resume, setResume] = useState(null);

  const {backendUrl , userData , userApplications , fetchUserData , fetchUserApplications} = useContext(AppContext)

  const  updateResume = async () => {

    try {
      const formData =  new FormData()
      formData.append('resume' , resume)

      const token = await getToken()

      const  {data} = await axios.post(backendUrl + '/api/users/update-resume' , 
        formData ,
        {headers:{Authorization: `Bearer ${token}`}}
      )

      if(data.success){
        toast.success(data.message)
        await fetchUserData()
      } else{
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
    setIsEdit(false)
    setResume(null)
  }

  useEffect(()=>{
    if(user){
      fetchUserApplications()
    }
  },[user])

  
  return (
    <>
      <Navbar />

      <div className="min-h-[70vh] bg-gray-50 py-8">
        <div className="container px-4 2xl:px-20 mx-auto">
          {/* Resume Section */}
          <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-lg p-6">
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-blue-200/30 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-purple-200/30 rounded-full blur-3xl"></div>

            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Your Resume
                </h2>
                <p className="text-gray-500 mt-1 text-sm">
                  Upload and manage your latest professional resume
                </p>
              </div>  

              <div className="flex flex-wrap gap-3">
                {isEdit || userData && userData.resume ===  "" ? (
                  <>
                    <label
                      htmlFor="resumeUpload"
                      className="cursor-pointer flex items-center"
                    >
                      <p className="bg-white text-blue-600 border border-blue-200 px-5 py-2.5 rounded-lg font-medium shadow-sm">
                        {resume ? resume.name : "Select Resume"}
                      </p>

                      <input
                        id="resumeUpload"
                        onChange={(e) => setResume(e.target.files[0])}
                        accept="application/pdf"
                        type="file"
                        hidden
                      />

                      <img
                        src={assets.profile_upload_icon}
                        alt=""
                        className="w-10 h-10 ml-3"
                      />
                    </label>

                    <button
                      onClick={updateResume}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-md hover:scale-105 transition-all duration-300"
                    >
                      Save Resume
                    </button>
                  </>
                ) : (
                  <>
                    <a
                    target="_blank"
                      href={userData.resume}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-md hover:scale-105 transition-all duration-300"
                    >
                      View Resume
                    </a>

                    <button
                      onClick={() => setIsEdit(true)}
                      className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition"
                    >
                      Edit Resume
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Applied Jobs Section */}
          <div className="mt-8 bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600">
              <h2 className="text-xl font-bold text-white">Jobs Applied</h2>
              <p className="text-blue-100 text-sm mt-1">
                Track all your job applications
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                      Company
                    </th>
                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                      Position
                    </th>
                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                      Location
                    </th>
                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                      Applied On
                    </th>
                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {userApplications.map((job, index) => (
                    <tr
                      key={index}
                      className="border-t border-gray-100 hover:bg-blue-50/30 transition"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                            <img
                              src={job.companyId.image}
                              alt=""
                              className="w-6 h-6 object-contain"
                            />
                          </div>

                          <span className="font-medium text-gray-800">
                            {job.companyId.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-700 font-medium">
                        {job.jobId.title}
                      </td>

                      <td className="px-5 py-4">
                        <span className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-xs font-medium">
                          {job.jobId. location}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-500">
                        {moment(job.date).format("ll")}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            job.status === "Accepted"
                              ? "bg-green-100 text-green-700"
                              : job.status === "Rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {job.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Applications;