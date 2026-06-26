import { useEffect, useRef, useState } from "react";
import Quill from "quill";
import { JobCategories, JobLocations } from "../src/assets/assets";

const AddJob = () => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState(" Bangalore");
  const [category, setCategory] = useState("Programming");
  const [level, setLevel] = useState("Beginner level");
  const [salary, setSalary] = useState(0);

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
      });
    }
  }, []);

 return (
  <div className="w-full px-8 py-6">
    <form className="max-w-4xl">

      <div className="mb-6">
        <p className="text-lg font-medium text-gray-800 mb-2">
          Job Title
        </p>
        <input
          className="w-full h-12 px-4 border border-gray-300 outline-none focus:border-blue-500"
          type="text"
          placeholder="Type here"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          required
        />
      </div>

      <div className="mb-6">
        <p className="text-lg font-medium text-gray-800 mb-2">
          Job Description
        </p>

        <div className="border border-gray-300 bg-white">
          <div ref={editorRef} className="min-h-[180px]" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

        <div>
          <p className="text-lg font-medium text-gray-800 mb-2">
            Job Category
          </p>
          <select
            className="w-full h-12 px-4 border border-gray-300 bg-white outline-none"
            onChange={(e) => setCategory(e.target.value)}
          >
            {JobCategories.map((category, index) => (
              <option key={index} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-lg font-medium text-gray-800 mb-2">
            Job Location
          </p>
          <select
            className="w-full h-12 px-4 border border-gray-300 bg-white outline-none"
            onChange={(e) => setLocation(e.target.value)}
          >
            {JobLocations.map((location, index) => (
              <option key={index} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="text-lg font-medium text-gray-800 mb-2">
            Job Level
          </p>
          <select
            className="w-full h-12 px-4 border border-gray-300 bg-white outline-none"
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="Beginner level">Beginner level</option>
            <option value="Intermediate level">Intermediate level</option>
            <option value="Senior level">Senior level</option>
          </select>
        </div>

      </div>

      <div className="mb-8 max-w-xs">
        <p className="text-lg font-medium text-gray-800 mb-2">
          Job Salary
        </p>
        <input
          min={0}
          className="w-full h-12 px-4 border border-gray-300 outline-none"
          onChange={(e) => setSalary(e.target.value)}
          type="Number"
          placeholder="2500"
        />
      </div>

      <button
        className="bg-black text-white px-14 py-3 text-lg font-medium hover:bg-gray-800 transition"
      >
        ADD
      </button>

    </form>
  </div>
);
};

export default AddJob;