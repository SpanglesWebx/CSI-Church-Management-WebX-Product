// import React, { useEffect, useState, useRef } from 'react'
// import { CiEdit } from "react-icons/ci";
// import { MdOutlineDeleteOutline } from "react-icons/md";
// import { MdOutlineFileDownload } from "react-icons/md";
// import { IoIosSearch, IoMdPrint } from "react-icons/io";
// import { FaEye, FaPlus, FaTrash } from "react-icons/fa";
// import Dropdown from "../../Components/Helpers/DropDown";
// import OfferingTable from "../../Components/Offerings/OfferingTable";
// import Modal from "../../Components/Expense/ExpenseFormModal";
// import { useForm } from "react-hook-form";
// import { useNavigate, useParams } from "react-router-dom";
// import { URL } from "../../App";
// import axios from "axios";
// import Pagination from "../../Components/Helpers/Pagination";
// import { MdVerified } from "react-icons/md";
// import { FailedMessage, SuccessMessage } from "../../Components/ToastMessage";
// import down from "../../assets/downloade.svg";
// import jsPDF from "jspdf";
// import 'jspdf-autotable';
// import moment from "moment";
// import ExcelJS from "exceljs";
// import { saveAs } from "file-saver";
// import FormControlLabel from '@mui/material/FormControlLabel';
// import Checkbox from '@mui/material/Checkbox';
// import './DashSundayschool.css'


// export const Student = () => {

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const { category } = useParams();
//   const [searchQuery, setSearchQuery] = useState("");
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");
//   const [serverError, setServerError] = useState("");
//   const [CurrentPage, setCurrentPage] = useState(1);
//   const [TotalPages, setTotalPages] = useState(1);
//   const [memberError, setMemberError] = useState("");
//   const [checkingMember, setCheckingMember] = useState(false);
//   // const [checking_NO_Name_MemberID, setChecking_NO_Name_MemberID] = useState(true);
//   const [memberDetails, setMemberDetails] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [totalAmount, setTotalAmount] = useState(null);
//   const token = window.localStorage.getItem("token");
//   const [classOptions, setClassOptions] = useState([]);
//   const [currentClass, setCurrentClass] = useState(null);
//   const [dateRange, setDateRange] = useState({ from: "", to: "" });
//   console.log(category);

//   const abortControllerRef = useRef(null);
//   const debounceTimeoutRef = useRef(null);

//   const checking_NO_Name_MemberID = category === "NO_Name_Offerings" ? false : true;
//   // console.log(checking_NO_Name_MemberID);

//   const MemberDisable = checking_NO_Name_MemberID === false ? true : false;
//   // console.log(MemberDisable);
//   const [eligibleMembers, setEligibleMembers] = useState([]);
//   const [selectedClassId, setSelectedClassId] = useState("");
//   const [selectedStudents, setSelectedStudents] = useState([]);
//   const [classList, setClassList] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [isViewModalOpen, setIsViewModalOpen] = useState(false);
//   const getCurrentDate = () => {
//     const today = new Date();
//     return today.toISOString().split("T")[0];
//   };

//   const [Response, setResponse] = useState({
//     status: null,
//     message: "",
//   });

//   const limit = 10; 

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//     setValue,
//     watch,
//   } = useForm({
//     defaultValues: {
//       date: getCurrentDate(),
//     },
//   });
//   const navigate = useNavigate();



//   const handlePageChange = (newPage) => {
//     setCurrentPage(newPage);
//   };


//   useEffect(() => {
//     const fetchClasses = async () => {
//       try {
//         const res = await axios.get(`${URL}/sunday-classes`, {
//           headers: { Authorization: token },
//         });
//         // ✅ Ensure always an array
//         setClassOptions(Array.isArray(res.data) ? res.data : res.data.classes || []);
//       } catch (err) {
//         console.error("Error fetching classes:", err);
//         setClassOptions([]); // fallback so map never breaks
//       }
//     };
//     fetchClasses();
//   }, [token]);



//   useEffect(() => {
//     const today = new Date().toISOString().split("T")[0];
//     setValue("date", today);
//   }, [setValue]);


//   const resetModal = () => {
//     setSelectedClassId("");
//     setEligibleMembers([]);
//     setSelectedStudents([]);
//     reset(); // from react-hook-form to clear inputs
//   };

//   const handleOpenModal = () => {
//     setMemberError("");
//     setCheckingMember(false);
//     setMemberDetails(null);
//     setIsModalOpen(true);
//     resetModal();
//   };

//   const handleCloseModal = () => {
//     setMemberError("");
//     setCheckingMember(false);
//     setMemberDetails(null);
//     setIsModalOpen(false);
//     resetModal();
//   };



//   const handleFromDateChange = (e) => {
//     setFromDate(e.target.value);
//     if (e.target.value && toDate) {
//       setDateRange({ from: e.target.value, to: toDate });
//     }
//   };

//   const handleToDateChange = (e) => {
//     setToDate(e.target.value);
//     if (fromDate && e.target.value) {
//       setDateRange({ from: fromDate, to: e.target.value });
//     }
//   };

//   const handleSearch = (e) => {
//     setSearchQuery(e.target.value);
//     setCurrentPage(1);

//   };

//   const today = new Date().toISOString().split("T")[0];
//   const onSubmit = async () => {
//     if (!selectedClassId) {
//       setServerError("Please select a class");
//       return;
//     }
//   // 🔹 Find the class info to check max_students
//   const currentClass = classOptions.find(c => c._id === selectedClassId);

//   if (!currentClass) {
//     setServerError("Class not found");
//     return;
//   }

//   const currentCount = currentClass.students?.length || 0;
//   const newCount = selectedStudents.length;

//   if (newCount > currentClass.max_students) {
//     alert(`Cannot add more than ${currentClass.max_students} students to this class.`);
//     return;
//   }
//     try {
//       await axios.post(
//         `${URL}/sunday-classes/${selectedClassId}/students`,
//         { students: selectedStudents },
//         { headers: { Authorization: token } }
//       );
//       alert("Students added successfully!");
//       fetchClasses();
//       setIsModalOpen(false);
//       setSelectedStudents([]);
//     } catch (err) {
//       console.error("Error saving students:", err);
//     }
//   };


//   const handleClassChange = async (e) => {
//     const selectedId = e.target.value;
//     setSelectedClassId(selectedId);

//     if (!selectedId) {
//       setEligibleMembers([]);
//       setSelectedStudents([]);
//       return;
//     }

//     try {
//       const res = await axios.get(`${URL}/sunday-classes/${selectedId}/students/eligible`, {
//         headers: { Authorization: token }
//       });
//       const data = res.data || [];

//       setEligibleMembers(data);

//       // ✅ Preselect students who are already enrolled
//       const preselected = data.filter(m => m.alreadyEnrolled);
//       setSelectedStudents(preselected);

//     } catch (err) {
//       console.error("Error fetching eligible members:", err);
//       setEligibleMembers([]);
//       setSelectedStudents([]);
//     }
//   };

//   const toggleStudentSelection = (member) => {
//     const isSelected = selectedStudents.some(s => s.member_id === member.member_id);

//     if (isSelected) {
//       // remove from selected
//       setSelectedStudents(selectedStudents.filter(s => s.member_id !== member.member_id));

//       // also update eligible list → set alreadyEnrolled false
//       setEligibleMembers(eligibleMembers.map(m =>
//         m.member_id === member.member_id ? { ...m, alreadyEnrolled: false } : m
//       ));
//     } else {
//       // add to selected
//       setSelectedStudents([...selectedStudents, member]);

//       // also update eligible list → mark as enrolled
//       setEligibleMembers(eligibleMembers.map(m =>
//         m.member_id === member.member_id ? { ...m, alreadyEnrolled: true } : m
//       ));
//     }
//   };

//   const fetchClasses = async () => {
//     try {
//       const res = await axios.get(`${URL}/sunday-classes`, {
//         headers: { Authorization: token },
//         params: {
//           search: searchQuery,
//           page: CurrentPage,
//           limit
//         }
//       });

//       setClassList(res.data.classes);
//       setTotalPages(res.data.totalPages);
//     } catch (err) {
//       console.error("Error fetching classes:", err);
//     }
//   };

//   // fetch whenever search or page changes
//   useEffect(() => {
//     fetchClasses();
//   }, [searchQuery, CurrentPage]);

// const handleViewDetails = (cls) => {
//   setSelectedClass(cls);
//   setIsViewModalOpen(true);
// };

// const handleCloseViewModal = () => {
//   setSelectedClass(null);
//   setIsViewModalOpen(false);
// };

//   return (
//     <>
//       <div className="">
        

//         <div className=" p-3 mx-1 mt-3 bg-white shadow-md rounded-[10px] ">
//           <div className="flex flex-col items-center justify-between lg:flex-row">
//             <h2 className="font-bold text-lg">Sunday Classes</h2>
//             <div className="flex flex-wrap items-center p-4 space-x-3 space-y-3 lg:space-y-0 lg:space-x-3">

//               <div className="relative">
//                 <div className="absolute inset-y-0 flex items-center pointer-events-none start-0 ps-3">
//                   <svg
//                     className="w-3 h-3 text-gray-500 dark:text-gray-400"
//                     aria-hidden="true"
//                     xmlns="http://www.w3.org/2000/svg"
//                     fill="none"
//                     viewBox="0 0 20 20"
//                   >
//                     <path
//                       stroke="currentColor"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
//                     />
//                   </svg>
//                 </div>
//                 <input
//                   type="search"
//                   id="default-search"
//                   className="block py-1 text-sm text-gray-900 rounded w-54 ps-8 bg-gray-50 focus:ring-lavender--600 focus:border-lavender--600 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-lavender--600 dark:focus:border-lavender--600"
//                   placeholder="Search..."
//                   value={searchQuery}
//                   onChange={handleSearch}
//                 />
//               </div>

//             </div>
//             <div className="flex w-full gap-x-4 lg:w-auto">
//               <button
//                 onClick={handleOpenModal}
//                 className="flex items-center w-full gap-2 px-5 py-2 text-white bg-lavender--600 rounded-lg lg:w-auto"
//               >
//                 <FaPlus /> Add Student
//               </button>
//             </div>
//           </div>

//           <div className="overflow-x-auto mt-8">
//             <table className="min-w-full ">
//               <thead>
//                 <tr className="">
//                   <th className="p-2 text-center">Sl No</th>
//                   <th className="p-2 text-center">Class</th>
//                   <th className="p-2 text-center">Range of Years</th>
//                   <th className="p-2 text-center">No. of Students (Currently)</th>
//                   <th className="p-2 text-center">Teacher</th>
//                   <th className="p-2 text-center">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//   {classList.filter(cls => cls.students && cls.students.length > 0).length === 0 ? (
//     <tr>
//       <td colSpan={6} className="p-4 text-center text-gray-500">
//         No data found
//       </td>
//     </tr>
//   ) : (
//     classList
//       .filter(cls => cls.students && cls.students.length > 0)
//       .map((cls, index) => (
//         <tr key={cls._id} className="border-b hover:bg-gray-50">
//           <td className="p-2 text-center">
//             {(CurrentPage - 1) * limit + index + 1}
//           </td>
//           <td className="p-2 text-center">
//             {cls.class_name} {cls.section_name}
//           </td>
//           <td className="p-2 text-center">
//             {moment(cls.year_from).format("YYYY")} to{" "}
//             {moment(cls.year_to).format("YYYY")}
//           </td>
//           <td className="p-2 text-center">{cls.students?.length || 0}</td>
//           <td className="p-2 text-center">{cls.teacher?.name || "-"}</td>
//           <td className="p-2 text-center action-icon">
//             <FaEye
//               size={18}
//               className="cursor-pointer text-blue-600 hover:text-blue-800 inline-block"
//               onClick={() => handleViewDetails(cls)}
//             />
//           </td>
//         </tr>
//       ))
//   )}
// </tbody>

//             </table>

//           </div>


//           <div className="relative flex flex-wrap items-center justify-center mt-4 space-x-3 select-none">
//             <button
//               onClick={() => setCurrentPage(CurrentPage - 1)}
//               disabled={CurrentPage === 1}
//               className="px-4 py-2 text-gray-700 bg-gray-200 rounded disabled:opacity-50"
//             >
//               Previous
//             </button>
//             <button
//               className={`px-4 py-2 rounded ${CurrentPage
//                 ? "bg-lavender--600 text-white"
//                 : "bg-gray-200 text-gray-700"
//                 }`}
//             >
//               {CurrentPage}
//             </button>
//             <button
//               onClick={() => setCurrentPage(CurrentPage + 1)}
//               disabled={CurrentPage === TotalPages || TotalPages === 0}
//               className="px-4 py-2 w-[100px] text-gray-700 bg-gray-200 rounded disabled:opacity-50"
//             >
//               Next
//             </button>
//             <div className="absolute flex px-3 space-x-2 rounded right-10 ">
//               <span className="px-4 py-2 text-center text-gray-700 bg-gray-100 rounded" >Total Page: <span >{TotalPages}</span>
//               </span>
//               <span
//                 onClick={() => setCurrentPage(TotalPages)}
//                 className={`${TotalPages === CurrentPage ? 'disabled opacity-50  bg-gray-100 px-4 py-2 cursor-not-allowed' : 'px-4 py-2 text-blue-400 bg-gray-100 rounded active:text-blue-800 hover:cursor-pointer'} `}
//               >
//                 Last Page
//               </span>
//             </div>
//           </div>
//         </div>


//         <Modal
//           isOpen={isModalOpen}
//           onClose={handleCloseModal}
//           title="Add Student"
//         >
//           <div className="max-w-[1300px] w-full">
//             <form onSubmit={handleSubmit(onSubmit)}>
//             <div className="max-h-[600px] overflow-y-auto pr-2">
//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <div className="w-full">
//                   <label
//                     htmlFor="class_section"
//                     className="block mb-3 font-semibold text-gray-800 dark:text-white"
//                   >
//                     Class & Section
//                   </label>
//                   <select
//                     id="class_section"
//                     {...register("class_section", { required: "Class & Section is required" })}
//                     onChange={handleClassChange}
//                     className="bg-gray-50 border border-gray-300 text-gray-800 rounded-lg focus:ring-lavender--600 focus:border-lavender--600 block w-full p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-slate-500 dark:focus:border-slate-500"
//                   >
//                     <option value="">Select Class & Section</option>
//                     {classOptions.map((cls, idx) => (
//                       <option key={cls._id} value={cls._id}>
//                         {cls.class_name}{cls.section_name ? ` - ${cls.section_name}` : ""}
//                       </option>

//                     ))}
//                   </select>

//                   {errors.class_section && (
//                     <p className="text-sm text-red-500">{errors.class_section.message}</p>
//                   )}
//                 </div>
//               </div>
//               {eligibleMembers.length > 0 && (
//                 <div className="grid grid-cols-2 gap-6">
//                   {/* Eligible Members */}
//                   <div>
//                     <h3 className="mb-2 font-semibold text-gray-700">Eligible Members</h3>
//                     <table className="min-w-full text-sm text-gray-600 border">
//                       <thead>
//                         <tr className="bg-gray-100">
                          
//                           <th className="p-2 border">Member ID</th>
//                           <th className="p-2 border">Name</th>
//                           <th className="p-2 border">DOB</th>
//                           <th className="p-2 border">Select</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {eligibleMembers
//                           .filter(m => !selectedStudents.some(s => s.member_id === m.member_id)) // ✅ remove already selected
//                           .map((m) => (
//                             <tr key={m.member_id}>
//                               <td className="p-2 border">{m.member_id}</td>
//                               <td className="p-2 border">{m.member_name}</td>
//                               <td className="p-2 border">
//                                 {m.date_of_birth ? moment(m.date_of_birth).format("DD-MM-YYYY") : "-"}
//                               </td>
//                               <td className="p-2 border text-center">
//                                 <input
//                                   type="checkbox"
//                                   checked={false}
//                                   disabled={
//                                     selectedStudents.length >= currentClass?.max_students // 🔹 disable when limit reached
//                                   }
//                                   onChange={() => toggleStudentSelection(m)}
//                                 />
//                               </td>
//                             </tr>
//                           ))}

//                       </tbody>
//                     </table>
//                   </div>

//                   {/* Selected Students */}
//                   <div>
//                     <h3 className="mb-2 font-semibold text-gray-700">Selected Students</h3>
//                     <table className="min-w-full text-sm text-gray-600 border">
//                       <thead>
//                         <tr className="bg-gray-100">
//                           <th className="p-2 border">Member ID</th>
//                           <th className="p-2 border">Name</th>
//                           <th className="p-2 border">DOB</th>
//                           <th className="p-2 border">Remove</th>
//                         </tr>
//                       </thead>
//                       <tbody>
                        
//                           {selectedStudents.map((m) => (
//                             <tr key={m.member_id}>
//                               <td className="p-2 border">{m.member_id}</td>
//                               <td className="p-2 border">{m.member_name}</td>
//                               <td className="p-2 border">
//                                 {m.date_of_birth ? moment(m.date_of_birth).format("DD-MM-YYYY") : "-"}
//                               </td>
//                               <td className="p-2 border">
//                                 <div className="flex justify-center items-center">
//                                   <FaTrash
//                                     className="text-red-500 cursor-pointer"
//                                     onClick={() => toggleStudentSelection(m)}
//                                   />
//                                 </div>
//                               </td>
//                             </tr>
//                           ))}
                        

//                       </tbody>
//                     </table>
//                   </div>
//                 </div>

//               )}


//               <div className="flex justify-end gap-3 mt-4">
//                 <button
//                   type="button"
//                   className="inline-flex justify-center px-4 py-2 text-base font-medium text-red-500 border border-transparent rounded-md focus:outline-none focus:ring-0 sm:text-sm"
//                   onClick={handleCloseModal}
//                 >
//                   Discard
//                 </button>
//                 <button
//                   type="submit"
//                   className="inline-flex justify-center px-4 py-2 text-base font-medium text-white bg-lavender--600 border border-transparent rounded-md shadow-sm hover:bg-lavender--600 focus:outline-none focus:ring-0 sm:text-sm"
//                 >
//                   Save
//                 </button>
//               </div>
//             </div>

//           </form>
//           </div>
          
//         </Modal>
//         <Modal
//           isOpen={isViewModalOpen}
//           onClose={handleCloseViewModal}
//           title="Class Details"
//         >
//           {selectedClass && (
//             <div className="max-h-[600px] overflow-y-auto">
//               {/* Class Info */}
//               <div className="grid grid-cols-1  sm:grid-cols-2 mb-2">
//                 <p>
//                   <strong>Class & Section:</strong> {selectedClass.class_name} {selectedClass.section_name}
//                 </p>
//                 <p>
//                   <strong>Teacher:</strong> {selectedClass.teacher?.name || "-"}
//                 </p>
//                 <p>
//                   <strong>Year Range:</strong>{" "}
//                   {moment(selectedClass.year_from).format("YYYY")} to{" "}
//                   {moment(selectedClass.year_to).format("YYYY")}
//                 </p>

//                 <p>
//                   <strong>Current Students:</strong> {selectedClass.students?.length || 0}
//                 </p>
//               </div>

//               {/* Students Table */}
//               <h3 className="mb-2 font-semibold text-gray-700">Students</h3>
//               <table className="min-w-full text-sm text-gray-600 border">
//                 <thead>
//                   <tr className="bg-gray-100">
//                     <th className="p-2 border text-center">Sl No</th>
//                     <th className="p-2 border text-center">Member ID</th>
//                     <th className="p-2 border text-center">Name</th>
//                     <th className="p-2 border text-center">DOB</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {selectedClass.students && selectedClass.students.length > 0 ? (
//                     selectedClass.students.map((s, index) => (
//                       <tr key={s._id} className="border-b">
//                         <td className="p-2 border text-center">{index + 1}</td>
//                         <td className="p-2 border text-center">{s.member_id}</td>
//                         <td className="p-2 border text-center">{s.member_name}</td>
//                         <td className="p-2 border text-center">
//                           {s.date_of_birth ? moment(s.date_of_birth).format("DD-MM-YYYY") : "-"}
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td colSpan={4} className="p-4 text-center text-gray-500">
//                         No students enrolled.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </Modal>

//         {Response.status !== null ? (
//           Response.status === "Success" ? (
//             <SuccessMessage Message={Response.message} />
//           ) : Response.status === "Failed" ? (
//             <FailedMessage Message={Response.message} />
//           ) : null
//         ) : null}
//       </div>
//     </>

//   )
// }


import React, { useEffect, useState } from "react";
import { FaPlus, FaEye, FaTrash } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import moment from "moment";
import Modal from "../../Components/Expense/ExpenseFormModal"; // reuse modal
import { URL } from "../../App";
import { FailedMessage, SuccessMessage } from "../../Components/ToastMessage";

export const Student = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [eligibleMembers, setEligibleMembers] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [classOptions, setClassOptions] = useState([]);
  const [classList, setClassList] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState("");
  const [selectedClass, setSelectedClass] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [Response, setResponse] = useState({ status: null, message: "" });
  const token = window.localStorage.getItem("token");
  const navigate = useNavigate();
  const [CurrentPage, setCurrentPage] = useState(1);
  const [TotalPages, setTotalPages] = useState(1);
  const pageSize = 10;
  const [searchQuery, setSearchQuery] = useState("");
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const fetchClasses = async (page = 1, query = "") => {
    try {
      const params = new URLSearchParams({ page, limit: pageSize, search: query });
      const res = await axios.get(`${URL}/sunday-classes?` + params.toString(), {
        headers: { Authorization: token },
      });
      setClassList(res.data.classes || []);
      setClassOptions(res.data.classes || []);
      setTotalPages(res.data.totalPages || 1);
      setCurrentPage(res.data.page || 1);
    } catch (err) {
      console.error("Error fetching classes:", err);
      setClassList([]);
      setClassOptions([]);
      setTotalPages(1);
    }
  };

  useEffect(() => {
    fetchClasses(CurrentPage, searchQuery);
  }, [CurrentPage, searchQuery]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const resetModal = () => {
    setSelectedClassId("");
    setEligibleMembers([]);
    setSelectedStudents([]);
    reset();
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
    resetModal();
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    resetModal();
  };

  const handleClassChange = async (e) => {
    const selectedId = e.target.value;
    setSelectedClassId(selectedId);
    if (!selectedId) {
      setSelectedClass(null);
      setEligibleMembers([]);
      setSelectedStudents([]);
      return;
    }
    try {
      const headers = { headers: { Authorization: token } };
      let cls = classList.find((c) => c._id === selectedId);
      if (!cls) {
        const clsRes = await axios.get(`${URL}/sunday-classes/${selectedId}`, headers);
        cls = clsRes.data;
      }
      setSelectedClass(cls);
      const preselected = (cls.students || []).map((s) => ({
        member_id: s.member_id,
        member_name: s.member_name,
        date_of_birth: s.date_of_birth,
        _id: s._id,
      }));
      setSelectedStudents(preselected);

      const res = await axios.get(
        `${URL}/sunday-classes/${selectedId}/students/eligible`,
        headers
      );

      const data = res.data || [];
      const eligibleFiltered = data.filter(
        (m) => !preselected.some((ps) => ps.member_id === m.member_id)
      );

      setEligibleMembers(eligibleFiltered);
    } catch (err) {
      console.error("Error fetching eligible SundayClass members:", err);
      setSelectedClass(null);
      setEligibleMembers([]);
      setSelectedStudents([]);
    }
  };

  const toggleStudentSelection = (member) => {
    const isSelected = selectedStudents.some((s) => s.member_id === member.member_id);
    if (isSelected) {
      setSelectedStudents(selectedStudents.filter((s) => s.member_id !== member.member_id));
      setEligibleMembers(
        eligibleMembers.map((m) =>
          m.member_id === member.member_id ? { ...m, alreadyEnrolled: false } : m
        )
      );
    } else {
      setSelectedStudents([...selectedStudents, member]);
      setEligibleMembers(
        eligibleMembers.map((m) =>
          m.member_id === member.member_id ? { ...m, alreadyEnrolled: true } : m
        )
      );
    }
  };

  const onSubmit = async () => {
    if (!selectedClassId) {
      alert("Please select a class");
      return;
    }
    try {
      await axios.post(
        `${URL}/sunday-classes/${selectedClassId}/students`,
        { students: selectedStudents },
        { headers: { Authorization: token } }
      );
      setResponse({ status: "Success", message: "Students added successfully!" });
      await fetchClasses(CurrentPage, searchQuery);
      handleCloseModal();
    } catch (err) {
      console.error("Error saving SundayClass students:", err);
      alert("Error saving students. Please try again.");
    }
  };

  const handleViewDetails = (cls) => {
    setSelectedClass(cls);
    setIsViewModalOpen(true);
  };

  const handleCloseViewModal = () => {
    setSelectedClass(null);
    setIsViewModalOpen(false);
  };

  useEffect(() => {
    setTotalPages(Math.ceil(classList.length / pageSize));
  }, [classList]);

  return (
    <div>
      <div className="h-full p-3 mx-1 mt-3 bg-white shadow-md rounded-[10px]">
        <div className="flex flex-col items-center justify-between lg:flex-row">
          <h2 className="font-bold text-lg">Sunday Classes</h2>
          <div className="relative">
            <div className="absolute inset-y-0 flex items-center pointer-events-none start-0 ps-3">
              <svg className="w-3 h-3 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
              </svg>
            </div>
            <input
              type="search"
              id="default-search"
              className="block py-1 text-sm text-gray-900 rounded w-54 ps-8 bg-gray-50 focus:ring-lavender--600 focus:border-lavender--600 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-lavender--600 dark:focus:border-lavender--600"
              placeholder="Search..."
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>
          <button
            onClick={handleOpenModal}
            className="flex items-center gap-2 px-4 py-2 text-white bg-lavender--600 rounded-lg"
          >
            <FaPlus /> Add Student
          </button>
        </div>

        {/* Class list table */}
        <div className="overflow-x-auto mt-6">
          <table className="min-w-full ">
            <thead>
              <tr>
                <th className="p-2 text-center">Sl No.</th>
                <th className="p-2 text-center">Class</th>
                <th className="p-2 text-center">Years</th>
                <th className="p-2 text-center">Teacher</th>
                <th className="p-2 text-center">Students</th>
                <th className="p-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {classList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-gray-500">
                    No data found
                  </td>
                </tr>
              ) : (
                classList.map((cls, idx) => (
                  <tr key={cls._id} className="border-b">
                    <td className="p-2 text-center">
                      {(CurrentPage - 1) * pageSize + idx + 1}
                    </td>
                    <td className="p-2 text-center">{cls.class_name} {cls.section_name}</td>
                    <td className="p-2 text-center">{moment(cls.year_from).format("YYYY")} - {moment(cls.year_to).format("YYYY")}</td>
                    <td className="p-2">{cls.teacher?.name || "-"}</td>
                    <td className="p-2 text-center">{cls.students?.length || 0}</td>
                    <td className="p-2 text-center">
                      <FaEye className="cursor-pointer text-blue-600 m-auto" onClick={() => handleViewDetails(cls)} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="relative flex flex-wrap items-center justify-center mt-4 space-x-3 select-none">
          <button
            onClick={() => setCurrentPage(CurrentPage - 1)}
            disabled={CurrentPage === 1}
            className="px-4 py-2 text-gray-700 bg-gray-200 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <button
            className={`px-4 py-2 rounded ${CurrentPage ? "bg-lavender--600 text-white" : "bg-gray-200 text-gray-700"}`}
          >
            {CurrentPage}
          </button>
          <button
            onClick={() => setCurrentPage(CurrentPage + 1)}
            disabled={CurrentPage === TotalPages || TotalPages === 0}
            className="px-4 py-2 w-[100px] text-gray-700 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
          <div className="absolute flex px-3 space-x-2 rounded right-10">
            <span className="px-4 py-2 text-center text-gray-700 bg-gray-100 rounded">
              Total Page: <span>{TotalPages}</span>
            </span>
            <span
              onClick={() => setCurrentPage(TotalPages)}
              className={`${TotalPages === CurrentPage ? "disabled opacity-50 bg-gray-100 px-4 py-2 cursor-not-allowed" : "px-4 py-2 text-blue-400 bg-gray-100 rounded active:text-blue-800 hover:cursor-pointer"}`}
            >
              Last Page
            </span>
          </div>
        </div>
      </div>

      {/* Add Students Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Add Student">
        <div className="max-w-[1300px] w-full">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="max-h-[600px] overflow-y-auto pr-2">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="w-full">
                  <label htmlFor="class_section" className="block mb-3 font-semibold text-gray-800 dark:text-white">Class & Section</label>
                  <select
                    id="class_section"
                    {...register("class_section", { required: "Class & Section is required" })}
                    onChange={handleClassChange}
                    className="bg-gray-50 border border-gray-300 text-gray-800 rounded-lg focus:ring-lavender--600 focus:border-lavender--600 block w-full p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-slate-500 dark:focus:border-slate-500"
                  >
                    <option value="">Select Class & Section</option>
                    {classOptions.map((cls) => (
                      <option key={cls._id} value={cls._id}>
                        {cls.class_name}{cls.section_name ? ` - ${cls.section_name}` : ""}
                      </option>
                    ))}
                  </select>
                  {errors.class_section && <p className="text-sm text-red-500">{errors.class_section.message}</p>}
                </div>
              </div>

              {/* Eligible + Selected Students */}
              {eligibleMembers.length > 0 && (
                <div className="grid grid-cols-2 gap-6 mt-4">
                  {/* Eligible Members */}
                  <div>
                    <h3 className="mb-2 font-semibold text-gray-700">Eligible Members</h3>
                    <table className="min-w-full text-sm border">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="p-2 border">Member ID</th>
                          <th className="p-2 border">Name</th>
                          <th className="p-2 border">DOB</th>
                          <th className="p-2 border">Select</th>
                        </tr>
                      </thead>
                      <tbody>
                        {eligibleMembers
                          .filter(m => !selectedStudents.some(s => s.member_id === m.member_id))
                          .map((m) => (
                            <tr key={m.member_id}>
                              <td className="p-2 border">{m.member_id}</td>
                              <td className="p-2 border">{m.member_name}</td>
                              <td className="p-2 border">{m.date_of_birth ? moment(m.date_of_birth).format("DD-MM-YYYY") : "-"}</td>
                              <td className="p-2 border text-center">
                                <input
                                  type="checkbox"
                                  checked={selectedStudents.some(s => s.member_id === m.member_id)}
                                  disabled={selectedStudents.length >= selectedClass?.max_students}
                                  onChange={() => toggleStudentSelection(m)}
                                />
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Selected Students */}
                  <div>
                    <h3 className="mb-2 font-semibold text-gray-700">Selected Students</h3>
                    <table className="min-w-full text-sm text-gray-600 border">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="p-2 border">Member ID</th>
                          <th className="p-2 border">Name</th>
                          <th className="p-2 border">DOB</th>
                          <th className="p-2 border">Remove</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedStudents.map((m) => (
                          <tr key={m.member_id}>
                            <td className="p-2 border">{m.member_id}</td>
                            <td className="p-2 border">{m.member_name}</td>
                            <td className="p-2 border">{m.date_of_birth ? moment(m.date_of_birth).format("DD-MM-YYYY") : "-"}</td>
                            <td className="p-2 border text-center">
                              <FaTrash className="text-red-500 cursor-pointer" onClick={() => toggleStudentSelection(m)} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-4">
                <button type="button" className="inline-flex justify-center px-4 py-2 text-base font-medium text-red-500 border border-transparent rounded-md focus:outline-none focus:ring-0 sm:text-sm" onClick={handleCloseModal}>Discard</button>
                <button type="submit" className="inline-flex justify-center px-4 py-2 text-base font-medium text-white bg-lavender--600 border border-transparent rounded-md shadow-sm hover:bg-lavender--600 focus:outline-none focus:ring-0 sm:text-sm">Save</button>
              </div>
            </div>
          </form>
        </div>
      </Modal>

      {/* View Class Details */}
      <Modal isOpen={isViewModalOpen} onClose={handleCloseViewModal} title="Class Details">
        {selectedClass && (
          <div className="max-h-[600px] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 mb-2">
              <p><strong>Class & Section:</strong> {selectedClass.class_name} {selectedClass.section_name}</p>
              <p><strong>Teacher:</strong> {selectedClass.teacher?.name || "-"}</p>
              <p><strong>Year Range:</strong> {moment(selectedClass.year_from).format("YYYY")} to {moment(selectedClass.year_to).format("YYYY")}</p>
              <p><strong>Current Students:</strong> {selectedClass.students?.length || 0}</p>
            </div>

            <h3 className="mb-2 font-semibold text-gray-700">Students</h3>
            <table className="min-w-full text-sm text-gray-600 border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 border text-center">Sl No</th>
                  <th className="p-2 border text-center">Member ID</th>
                  <th className="p-2 border text-center">Name</th>
                  <th className="p-2 border text-center">DOB</th>
                </tr>
              </thead>
              <tbody>
                {selectedClass.students && selectedClass.students.length > 0 ? (
                  selectedClass.students.map((s, idx) => (
                    <tr key={s.member_id}>
                      <td className="p-2 border text-center">{idx + 1}</td>
                      <td className="p-2 border text-center">{s.member_id}</td>
                      <td className="p-2 border text-center">{s.member_name}</td>
                      <td className="p-2 border text-center">{s.date_of_birth ? moment(s.date_of_birth).format("DD-MM-YYYY") : "-"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-500">No students found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </Modal>
    </div>
  );
};

