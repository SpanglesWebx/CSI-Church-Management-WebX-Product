import React, { useState, useEffect } from "react";
import { FaEye, FaPlus } from "react-icons/fa";
import Modal from "../../Components/Expense/ExpenseFormModal";
import axios from "axios";
import { URL } from "../../App";
import { CiEdit } from "react-icons/ci";

export const AddHarvestItem = () => {
  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    amount: "",
    description: "",
  });
  const [selectedItem, setSelectedItem] = useState(null);
  const token = window.localStorage.getItem("token");
  // pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 15;

  const [Response, setResponse] = useState({ status: null, message: "" });

   // Fetch items with pagination
  const fetchItems = async (page = 1) => {
    try {
      const res = await axios.get(
        `${URL}/harvest-items?page=${page}&limit=15`,
        {
          headers: { Authorization: token },
        }
      );
      setItems(res.data.items);
      setTotalPages(res.data.totalPages);
      setCurrentPage(res.data.currentPage);
    } catch (err) {
      console.error("Error fetching items:", err);
    }
  };

  useEffect(() => {
    fetchItems(currentPage);
  }, [currentPage]);

  const handleOpen = () => {setFormData({
    code: "",
    name: "",
    amount: "",
    description: ""
  });
  setIsModalOpen(true)};
  const handleClose = () => {
    setIsModalOpen(false);
    setFormData({ code: "", name: "", amount: "", description: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    if (!formData.code || !formData.name) return;
    try {
      await axios.post(`${URL}/harvest-items`, formData, {
        headers: { Authorization: token }, // ✅ reuses same token
      });
      fetchItems(currentPage);
      handleClose();
    } catch (err) {
      console.error("Error adding item:", err);
    }
  };

    // ➤ Open View/Edit Modal
const handleView = (item) => {
  setSelectedItem(item);
  setFormData(item); // preload form with item values
  setIsEditMode(false); // ✅ always open in read-only mode
  setIsViewOpen(true);
};

  // ➤ Update Item
  const handleUpdate = async () => {
    if (!formData.code || !formData.name) return;
    try {
      await axios.put(`${URL}/harvest-items/${selectedItem._id}`, formData, {
        headers: { Authorization: token },
      });
      fetchItems(currentPage);
      setIsEditMode(false); // ✅ back to readonly after updating
      setIsViewOpen(false);
    } catch (err) {
      console.error("Error updating item:", err);
    }
  };

  return (
    <div className="">
      <div className="p-4 mx-1 mt-3 bg-white shadow-md rounded-[10px] ">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Harvest Items</h2>
          <button
            onClick={handleOpen}
            className="flex items-center gap-2 bg-lavender--600 text-white px-4 py-2 rounded-lg "
          >
            <FaPlus /> Add Item
          </button>
        </div>

        {/* Table */}
        <table className="w-full text-sm text-left text-gray-500 rtl:text-right dark:text-gray-400">
          <thead className="text-base text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-400 text-center">
            <tr className="text-center">
              <th className="p-2 ">Sl. No.</th>
              <th className="p-2 ">Code</th>
              <th className="p-2 ">Item Name</th>
              <th className="p-2 ">Amount</th>
              <th className="p-2 ">Action</th>
            </tr>
          </thead>
          <tbody>
             {items.length > 0 ? (
              items.map((item, index) => (
                <tr key={item.id} className="border-b text-center">
                  <td className="p-2 ">{(currentPage - 1) * 15 + index + 1}</td>
                  <td className="p-2 ">{item.code}</td>
                  <td className="p-2 ">{item.name}</td>
                  <td className="p-2 ">{item.amount}</td>
                  <td className="p-2 ">
                    <FaEye
                      size={18}
                      className="cursor-pointer text-blue-600 hover:text-blue-800 inline-block"
                      onClick={() => handleView(item)}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  No items added yet
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-center mt-4 space-x-2">
          <button
            onClick={() => setCurrentPage((p) => p - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 text-gray-700 bg-gray-200 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-4 py-2 bg-lavender--600 text-white rounded">
            {currentPage}
          </span>
          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-4 py-2 text-gray-700 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
          <div className="absolute flex px-3 space-x-2 rounded right-10">
            <span className="px-4 py-2 text-center text-gray-700 bg-gray-100 rounded">
              Total Pages: {totalPages}
            </span>
            <span
              onClick={() => setCurrentPage(totalPages)}
              className={`${
                totalPages === currentPage
                  ? "opacity-50 bg-gray-100 px-4 py-2 cursor-not-allowed"
                  : "px-4 py-2 text-blue-400 bg-gray-100 rounded hover:cursor-pointer"
              }`}
            >
              Last Page
            </span>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={handleClose}>
        <h3 className="text-lg font-semibold mb-4">Add Harvest Item</h3>
        <div className="p-4 border rounded-lg bg-gray-50">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Enter Code */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Enter Code</label>
              <input
                type="text"
                name="code"
                value={formData.code}
                onChange={handleChange}
                required
                placeholder="Enter Code"
                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
              />
            </div>
            {/* Item Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Item Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Item Name"
                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
              />
            </div>
            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Amount</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Amount"
                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
              />
            </div>
          </div>

          {/* Checkbox to toggle description */}
          <div className="mt-4">
            <label className="inline-flex items-center">
              <input
                type="checkbox"
                checked={formData.hasDescription || false}
                onChange={(e) =>
                  setFormData({ ...formData, hasDescription: e.target.checked })
                }
                className="rounded border-gray-300 text-lavender--600 focus:ring-lavender--600"
              />
              <span className="ml-2 text-sm text-gray-700">Add Description</span>
            </label>
          </div>

          {/* Conditionally render description */}
          {formData.hasDescription && (
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                name="description"
                value={formData.description || ""}
                onChange={handleChange}
                placeholder="Enter description here..."
                rows="3"
                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm sm:text-sm"
              />
            </div>
          )}
        </div>

        {/* Add button */}
        <div className="mt-4 flex justify-end">
          <button
            onClick={handleAdd}
            className="bg-lavender--600 text-white px-4 py-2 rounded hover:bg-lavender--700"
          >
            Add
          </button>
        </div>
      </Modal>

      {/* ➤ View/Edit Modal */}
      <Modal
        isOpen={isViewOpen}
        onClose={() => {
          setIsViewOpen(false);
          setIsEditMode(false); // ✅ reset edit mode when closing
        }}
      >

        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">View / Edit Harvest Item</h3>

          {/* Pencil icon for toggling edit mode */}
          <CiEdit
            size={20}
            className={`cursor-pointer ${isEditMode ? "text-green-600" : "text-gray-500"}`}
            title={isEditMode ? "Editing enabled" : "Click to enable edit"}
            onClick={() => setIsEditMode(!isEditMode)}
          />
        </div>

        <div className="p-4 border rounded-lg bg-gray-50">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Code */}
            <div>
              <label className="block text-sm font-medium">Code</label>
              <input
                type="text"
                name="code"
                value={formData.code}
                onChange={handleChange}
                disabled={!isEditMode}
                className="block w-full mt-1 border-gray-300 rounded-md disabled:bg-gray-100"
              />
            </div>

            {/* Item Name */}
            <div>
              <label className="block text-sm font-medium">Item Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditMode}
                className="block w-full mt-1 border-gray-300 rounded-md disabled:bg-gray-100"
              />
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium">Amount</label>
              <input
                type="number"
                name="amount"
                value={formData.amount || ""}
                onChange={handleChange}
                disabled={!isEditMode}
                className="block w-full mt-1 border-gray-300 rounded-md disabled:bg-gray-100"
              />
            </div>
          </div>

          {/* Description */}
          <div className="mt-3">
            <label className="block text-sm font-medium">Description</label>
            <textarea
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              disabled={!isEditMode}
              rows="3"
              className="block w-full mt-1 border-gray-300 rounded-md disabled:bg-gray-100"
            />
          </div>
        </div>

        {/* Update button visible only when editing */}
        {isEditMode && (
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleUpdate}
              className="bg-lavender--600 text-white px-4 py-2 rounded hover:bg-lavender--700"
            >
              Update
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};
