import { useContext, useEffect, useRef, useState } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { JobCategories, JobLocations } from "../src/assets/assets";
import axios from "axios";
import { AppContext } from "../context/App.Context";
import { toast } from "react-toastify";

const AddJob = () => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("Bangalore");
  const [category, setCategory] = useState("Programming");
  const [level, setLevel] = useState("Beginner level");
  const [salary, setSalary] = useState("");

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const { backendUrl, companyToken } = useContext(AppContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const description = quillRef.current.root.innerHTML;

      const { data } = await axios.post(
        backendUrl + "/api/company/post-job",
        { title, description, location, salary, category, level },
        { headers: { token: companyToken } }
      );

      if (data.success) {
        toast.success(data.message);
        setTitle("");
        setSalary("");
        setLocation("Bangalore");
        setCategory("Programming");
        setLevel("Beginner level");
        quillRef.current.root.innerHTML = "";
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Write responsibilities, requirements, benefits...",
      });
    }
  }, []);

  const inputStyle =
    "w-full h-12 px-4 rounded-2xl border border-slate-200 bg-slate-50/80 text-slate-700 outline-none transition-all duration-300 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 shadow-sm";

  const labelStyle = "block text-sm font-bold text-slate-700 mb-2";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 mb-8 shadow-2xl">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/20 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-cyan-300/20 rounded-full blur-2xl"></div>

          <div className="relative">
            <p className="inline-flex px-4 py-1 rounded-full bg-white/20 text-white text-sm font-semibold mb-4">
              Recruiter Dashboard
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white">
              Post a New Job
            </h1>
            <p className="text-blue-100 mt-2 max-w-2xl">
              Create a professional job opening and start receiving candidate
              applications.
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmitHandler}
          className="bg-white/90 backdrop-blur-xl rounded-[2rem] border border-white shadow-[0_25px_80px_rgba(37,99,235,0.18)] p-6 md:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div>
              <label className={labelStyle}>Job Title</label>
              <input
                type="text"
                placeholder="e.g. MERN Stack Developer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className={inputStyle}
              />
            </div>

            <div>
              <label className={labelStyle}>Annual Salary (₹)</label>
              <input
                type="number"
                min={0}
                placeholder="e.g. 500000"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className={inputStyle}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className={labelStyle}>Job Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputStyle}
              >
                {JobCategories.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelStyle}>Job Location</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={inputStyle}
              >
                {JobLocations.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelStyle}>Experience Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className={inputStyle}
              >
                <option value="Beginner level">Beginner Level</option>
                <option value="Intermediate level">Intermediate Level</option>
                <option value="Senior level">Senior Level</option>
              </select>
            </div>
          </div>

          <div className="mb-10">
            <label className={labelStyle}>Job Description</label>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-100 transition-all">
              <div className="bg-slate-50 px-5 py-3 border-b border-slate-200">
                <p className="text-sm font-semibold text-slate-600">
                  Add role details, skills, responsibilities and benefits
                </p>
              </div>

              <div ref={editorRef} className="min-h-[240px]" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-slate-100 pt-8">
            <p className="text-sm text-slate-500">
              Review all details before publishing this job.
            </p>

            <button
              type="submit"
              className="px-10 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold shadow-xl shadow-indigo-200 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Post Job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddJob;