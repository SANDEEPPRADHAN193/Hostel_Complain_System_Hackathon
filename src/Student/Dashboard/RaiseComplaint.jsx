import { useState } from "react"
import { UploadCloud } from "lucide-react"
import axios from "axios";


const RaiseComplaint = () => {
  const [form, setForm] = useState({
    type: "",
    room: "",
    description: "",
    image: null,
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e) => {
    setForm({ ...form, image: e.target.files[0] })
  }

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   // 🟡 Fake API simulation (backend nahi hai abhi)
//   console.log("Submitting complaint:", form);

//   try {
//     // Loader jaisa feel
//     await new Promise((resolve) => setTimeout(resolve, 1200));

//     alert("✅ Complaint submitted successfully (demo)");

//     handleClear();

//   } catch (error) {
//     console.error(error);
//     alert("❌ Something went wrong");
//   }
// };
//before admin
// const handleSubmit = (e) => {
//   e.preventDefault()

//   const existing = JSON.parse(localStorage.getItem("complaints")) || []

//   const newComplaint = {
//     id: "COMP#" + Date.now(),
//     type: form.type,
//     room: form.room,
//     description: form.description,
//     date: new Date().toLocaleDateString(),
//     status: "Pending", // backend aane tak hold
//   }

//   localStorage.setItem(
//     "complaints",
//     JSON.stringify([newComplaint, ...existing])
//   )

//   alert("Complaint Submitted (Demo)")
//   handleClear()
// }
//after admin
const handleSubmit = (e) => {
  e.preventDefault()

  const existingComplaints =
    JSON.parse(localStorage.getItem("complaints")) || []

  const newComplaint = {
    id: Date.now(),
    student: "Rahul Sharma",
    type: form.type,
    room: form.room,
    description: form.description,
    status: "Pending",
    priority: "Low",
    date: new Date().toLocaleString(),
  }

  localStorage.setItem(
    "complaints",
    JSON.stringify([...existingComplaints, newComplaint])
  )

  alert("Complaint Submitted Successfully")
  handleClear()
}



  const handleClear = () => {
    setForm({
      type: "",
      room: "",
      description: "",
      image: null,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-6">

      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8">

        {/* HEADER */}
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          🛠 Raise a Complaint
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* COMPLAINT TYPE */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Complaint Type
            </label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
              className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Type</option>
              <option>Electrical</option>
              <option>Housekeeping</option>
              <option>Internet / WiFi</option>
              <option>Mess / Food</option>
              <option>Others</option>
            </select>
          </div>

          {/* ROOM NUMBER */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Room Number
            </label>
            <input
              type="text"
              name="room"
              value={form.room}
              onChange={handleChange}
              placeholder="B-205"
              required
              className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the issue clearly..."
              rows="4"
              required
              className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* FILE UPLOAD */}
          <div className="border border-dashed rounded-lg p-4 text-center">
            <label className="flex flex-col items-center cursor-pointer text-gray-500">
              <UploadCloud size={30} />
              <span className="text-sm mt-1">
                Upload Photo (optional)
              </span>
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleFileChange}
              />
            </label>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Submit Complaint
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Clear
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default RaiseComplaint
