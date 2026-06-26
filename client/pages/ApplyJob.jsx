import { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import moment from "moment";

import { AppContext } from "../context/App.Context";
import Loading from "../components/Loading";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ApplyJob = () => {
  const { id } = useParams();
  const { jobs } = useContext(AppContext);

  const [JobData, setJobData] = useState(null);

  useEffect(() => {
    if (jobs && jobs.length > 0) {
      const data = jobs.find((job) => job._id === id);

      if (data) {
        setJobData(data);
      }
    }
  }, [id, jobs]);

  return JobData ? (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <div className="container mx-auto px-4 2xl:px-20 mt-10 mb-16">
          {/* Job Header */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-50 via-white to-indigo-50 border border-blue-100 shadow-xl p-8 md:p-10">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-200/30 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-200/30 rounded-full blur-3xl"></div>

            <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="w-28 h-28 bg-white rounded-2xl border border-gray-200 shadow-lg flex items-center justify-center hover:scale-105 transition duration-300">
                  <img
                    src={JobData.companyId?.image}
                    alt=""
                    className="w-16 h-16 object-contain"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                      {JobData.title}
                    </h1>

                    <span className="px-3 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                      Hiring
                    </span>
                  </div>

                  <p className="mt-2 text-lg font-medium text-blue-700">
                    {JobData.companyId?.name}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-5">
                    <span className="px-4 py-2 text-sm font-medium bg-white border border-gray-200 rounded-full shadow-sm">
                      📍 {JobData.location}
                    </span>

                    <span className="px-4 py-2 text-sm font-medium text-purple-700 bg-purple-50 border border-purple-200 rounded-full shadow-sm">
                      👨‍💻 {JobData.level}
                    </span>

                    <span className="px-4 py-2 text-sm font-medium text-green-700 bg-green-50 border border-green-200 rounded-full shadow-sm">
                      💰 CTC: {JobData.salary}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-4">
                <button className="px-10 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-blue-300 hover:scale-105 transition-all duration-300">
                  Apply Now →
                </button>

                <p className="text-sm text-gray-500">
                  Posted{" "}
                  {JobData.date ? moment(JobData.date).fromNow() : "Recently"}
                </p>
              </div>
            </div>
          </div>

          {/* Content + Sidebar */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Job Description */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-md border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-blue-600 pl-4">
                Job Description
              </h2>

              <div
                className="mt-6 text-gray-600 leading-8"
                dangerouslySetInnerHTML={{ __html: JobData.description }}
              />

              <button className="mt-8 px-10 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-blue-300 hover:scale-105 transition-all duration-300">
                Apply Now →
              </button>
            </div>

            {/* Sidebar */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-5">
                More jobs from {JobData.companyId?.name}
              </h3>

              <div className="space-y-6">
                {jobs
                  .filter(
                    (job) =>
                      job.companyId?._id === JobData.companyId?._id &&
                      job._id !== JobData._id
                  )
                  .slice(0, 3)
                  .map((job) => (
                    <div
                      key={job._id}
                      className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                      <img
                        src={job.companyId?.image}
                        alt=""
                        className="w-11 h-11 object-contain mb-4"
                      />

                      <h4 className="text-lg font-bold text-gray-800">
                        {job.title}
                      </h4>

                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="px-3 py-1 text-xs bg-blue-50 text-blue-600 border border-blue-200 rounded-md">
                          {job.location}
                        </span>

                        <span className="px-3 py-1 text-xs bg-red-50 text-red-500 border border-red-200 rounded-md">
                          {job.level}
                        </span>
                      </div>

                      <p className="text-sm text-gray-500 mt-4 line-clamp-3">
                        {job.description?.replace(/<[^>]+>/g, "")}
                      </p>

                      <div className="flex gap-3 mt-5">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium shadow-sm transition">
                          Apply now
                        </button>

                        <Link
                          to={`/apply-job/${job._id}`}
                          className="flex-1 text-center border border-gray-200 hover:bg-gray-50 text-gray-600 py-2 rounded-lg text-sm font-medium transition"
                        >
                          Learn more
                        </Link>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  ) : (
    <Loading />
  );
};

export default ApplyJob;