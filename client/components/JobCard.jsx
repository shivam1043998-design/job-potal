import { assets } from "../src/assets/assets";
import {useNavigate} from 'react-router-dom'

const JobCard = ({ job }) => {

  const navigate = useNavigate()


  return (
    <div className="border border-gray-200 p-6 rounded-xl bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <div className="flex justify-between items-center">
        <img className="h-8" src={job.companyId.image} alt="" />
      </div>

      <h4 className="font-medium text-xl mt-2">{job.title}</h4>

      <div className="flex flex-wrap gap-2 mt-3">
        <span className="px-4 py-1.5 text-sm font-medium text-blue-700 bg-blue-50/80 border border-blue-200 rounded-full shadow-sm" >{job.location}</span>
        <span className="px-4 py-1.5 text-sm font-semibold text-red-700 bg-red-50 border border-red-200 rounded-full shadow-sm hover:shadow-md transition-all">{job.level}</span>
      </div>

      <p
      className="text-gray-500 text-sm mt-4"
        dangerouslySetInnerHTML={{
          __html: `${job.description.slice(0, 150)}...`,
        }}
      />

      <div className="flex gap-3 mt-4">
        <button onClick={()=>{navigate(`/apply-job/${job._id}`); scrollTo(0,0)}} className="bg-blue-600 text-white px-5 py-2.5 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300">Apply Now</button>
        <button onClick={()=>{navigate(`/apply-job/${job._id}`); scrollTo(0,0)}} className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg shadow-md hover:bg-gray-50 hover:shadow-lg transition-all duration-300">Learn More</button>
      </div>
    </div>
  );
};

export default JobCard;