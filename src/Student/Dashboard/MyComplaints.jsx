// import { useEffect, useState } from "react"

// const MyComplaints = () => {
//   const [complaints, setComplaints] = useState([])

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("complaints")) || []
//     setComplaints(data)
//   }, [])

//   return (
//     <div className="min-h-screen bg-slate-100 p-10">
//       <h2 className="text-2xl font-bold mb-8">My Complaints</h2>

//       {complaints.length === 0 && (
//         <p className="text-gray-500">No complaints raised yet.</p>
//       )}

//       <div className="space-y-6">
//         {complaints.map((c) => (
//           <div
//             key={c.id}
//             className="bg-white p-6 rounded-xl shadow flex justify-between"
//           >
//             <div>
//               <p className="text-sm text-gray-400">{c.id}</p>
//               <h3 className="font-semibold">{c.type}</h3>
//               <p className="text-gray-600">Room: {c.room}</p>
//               <p className="text-gray-500 text-sm">{c.description}</p>
//               <p className="text-xs text-gray-400 mt-1">
//                 Raised on: {c.date}
//               </p>
//             </div>

//             <span className="text-yellow-500 font-medium">
//               {c.status}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default MyComplaints

//2 (delete wale option ke saath)
import { useEffect, useState } from "react";

const MyComplaints = () => {
  const [complaints, setComplaints] = useState([]);

  // useEffect(() => {
  //   const data = JSON.parse(localStorage.getItem("complaints")) || []
  //   setComplaints(data)
  // }, [])
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("complaints")) || [];
    setComplaints(stored);
  }, []);

  // ❌ DELETE COMPLAINT (DEMO)
  // const handleDelete = (id) => {
  //   const updatedComplaints = complaints.filter((c) => c.id !== id);

  //   setComplaints(updatedComplaints);
  //   localStorage.setItem("complaints", JSON.stringify(updatedComplaints));
  // };
  const deleteComplaint = (id) => {
    const updated = complaints.filter((c) => c.id !== id);
    setComplaints(updated);
    localStorage.setItem("complaints", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-slate-100 p-10">
      <h2 className="text-2xl font-bold mb-8">My Complaints</h2>

      {complaints.length === 0 && (
        <p className="text-gray-500">No complaints raised yet.</p>
      )}

      <div className="space-y-6">
        {complaints.map((c) => (
          <div
            key={c.id}
            className="bg-white p-6 rounded-xl shadow flex justify-between items-start"
          >
            <div>
              <p className="text-sm text-gray-400">{c.id}</p>
              <h3 className="font-semibold">{c.type}</h3>
              <p className="text-gray-600">Room: {c.room}</p>
              <p className="text-gray-500 text-sm">{c.description}</p>
              <p className="text-xs text-gray-400 mt-1">Raised on: {c.date}</p>
            </div>

            <div className="flex flex-col items-end gap-3">
              <span className="text-yellow-500 font-medium">{c.status}</span>

              {/* DELETE BUTTON */}
              <button
                onClick={() => deleteComplaint(c.id)}
                className="text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyComplaints;
