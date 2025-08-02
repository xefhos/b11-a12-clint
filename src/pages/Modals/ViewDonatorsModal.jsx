// src/pages/Modals/ViewDonatorsModal.jsx
import React, { useEffect } from "react";

const ViewDonatorsModal = ({ donators, onClose }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      role="dialog"
      aria-modal="true"
      onClick={onClose} // close if user clicks outside modal box
    >
      <div
        className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md relative"
        onClick={(e) => e.stopPropagation()} // prevent close when clicking inside
      >
        <button
          aria-label="Close modal"
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-xl font-semibold mb-4">Donators</h2>
        <ul className="space-y-2 max-h-60 overflow-y-auto">
          {donators && donators.length > 0 ? (
            donators.map((donator, index) => (
              <li
                key={index}
                className="flex justify-between items-center border-b pb-2"
              >
                <span>{donator.name || "Anonymous"}</span>
                <span className="font-medium text-green-600">
                  ${donator.amount ?? 0}
                </span>
              </li>
            ))
          ) : (
            <p className="text-gray-500">No donations yet.</p>
          )}
        </ul>
      </div>
    </div>
  );
};

export default ViewDonatorsModal;
