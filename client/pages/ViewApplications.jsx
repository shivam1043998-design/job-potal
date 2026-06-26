import { assets, viewApplicationsPageData } from "../src/assets/assets";

const ViewApplications = () => {
  return (
    <div className="container mx-auto p-4">
      <div className="overflow-x-auto">
        <table className="w-full max-w-5xl bg-white border border-gray-200 text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-900">
              <th className="py-4 px-6 text-left font-semibold">#</th>
              <th className="py-4 px-6 text-left font-semibold">User name</th>
              <th className="py-4 px-6 text-left font-semibold max-sm:hidden">
                Job Title
              </th>
              <th className="py-4 px-6 text-left font-semibold max-sm:hidden">
                Location
              </th>
              <th className="py-4 px-6 text-left font-semibold">Resume</th>
              <th className="py-4 px-6 text-left font-semibold">Action</th>
            </tr>
          </thead>

          <tbody>
            {viewApplicationsPageData.map((applicant, index) => (
              <tr
                key={index}
                className="border-b border-gray-200 text-gray-700 hover:bg-gray-50 transition"
              >
                <td className="py-4 px-6">{index + 1}</td>

                <td className="py-4 px-6">
                  <div className="flex items-center gap-4">
                    <img
                      className="w-11 h-11 rounded-full object-cover max-sm:hidden"
                      src={applicant.imgSrc}
                      alt={applicant.name}
                    />
                    <span className="font-medium text-gray-800">
                      {applicant.name}
                    </span>
                  </div>
                </td>

                <td className="py-4 px-6 max-sm:hidden">
                  {applicant.jobTitle}
                </td>

                <td className="py-4 px-6 max-sm:hidden">
                  {applicant.location}
                </td>

                <td className="py-4 px-6">
                  <a
                    href="#"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-blue-50 text-blue-500 px-4 py-3 rounded-md hover:bg-blue-100 transition"
                  >
                    Resume
                    <img
                      src={assets.resume_download_icon}
                      alt=""
                      className="w-4 h-4"
                    />
                  </a>
                </td>

                <td className="py-4 px-6 relative">
                  <div className="relative inline-block text-left group">
                    <button className="text-gray-500 text-xl px-2 hover:text-gray-800">
                      ...
                    </button>

                    <div className="hidden group-hover:block absolute right-0 top-full mt-1 w-36 bg-white border border-gray-200 rounded-sm shadow-lg z-20">
                      <button className="block w-full text-left px-5 py-3 text-blue-500 hover:bg-gray-100">
                        Accept
                      </button>
                      <button className="block w-full text-left px-5 py-3 text-red-500 hover:bg-gray-100">
                        Reject
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewApplications;