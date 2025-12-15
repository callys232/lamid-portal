"use client";

import { useState, useEffect, ChangeEvent } from "react";
import { motion } from "framer-motion";
import PersonalInfo from "./PersonalInfo";
import Portfolio from "./portfolio";
import TablePage from "./TablePage";
import CheckboxesPage from "./CheckboxesPage";
import ReviewPage from "./ReviewPage";
import SuccessPage from "./SuccessPage";
import ProgressBar from "./progressBar";
import { FormData } from "@/types/forms";

interface GetDiagnosticsProps {
  closeModal?: () => void;
}

const GetDiagnostics: React.FC<GetDiagnosticsProps> = ({ closeModal }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState<FormData>(() => {
    try {
      const savedData = localStorage.getItem("formData");
      return savedData
        ? (JSON.parse(savedData) as FormData)
        : {
            fullname: "",
            email: "",
            gender: "",
            address: "",
            city: "",
            state: "",
            businessCategory: "",
            resume: null,
            businessDocs: null,
            tableData: Array.from({ length: 4 }, () => Array(5).fill("")),
            checkboxes: [],
            contactMethods: [],
            experience: "",
            filter: "",
          };
    } catch (error) {
      console.error("Error loading form data:", error);
      return {
        fullname: "",
        email: "",
        gender: "",
        address: "",
        city: "",
        state: "",
        businessCategory: "",
        resume: null,
        businessDocs: null,
        tableData: Array.from({ length: 4 }, () => Array(5).fill("")),
        checkboxes: [],
        contactMethods: [],
        experience: "",
        filter: "",
      };
    }
  });

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  useEffect(() => {
    document.body.style.overflow = isFormOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isFormOpen]);

  const validateInputs = (): boolean => {
    if (step === 1 && !formData.fullname) {
      setError("Enter your full name.");
      return false;
    }
    if (step === 2 && (!formData.email || !formData.email.includes("@"))) {
      setError("Enter a valid email.");
      return false;
    }
    if (
      step === 3 &&
      !formData.tableData.flat().some((cell) => cell.trim() !== "")
    ) {
      setError("Fill in at least one table field.");
      return false;
    }
    if (step === 4 && formData.checkboxes.length === 0) {
      setError("Select at least one option.");
      return false;
    }

    setError("");
    return true;
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (file && !allowedTypes.includes(file.type)) {
      setError("Only PDF or DOCX files are allowed.");
      e.target.value = "";
      return;
    }

    if (file) {
      setFormData({ ...formData, [e.target.id]: file });
    }
    setError("");
  };

  const handleProceed = () => {
    if (!validateInputs()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setStep((prevStep) => Math.min(prevStep + 1, 6));
      setIsSubmitting(false);
    }, 1000);
  };

  const handlePrevious = () => setStep((prevStep) => Math.max(prevStep - 1, 1));

  return (
    <motion.div
      key={step}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className={`min-h-screen flex flex-col justify-center items-center ${
        isFormOpen
          ? "bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl rounded-lg"
          : "bg-transparent"
      }`}
    >
      <div className="bg-black p-6 rounded-lg shadow-lg w-full max-w-md">
        {error && (
          <div
            className="bg-red-900/40 border border-red-600 text-red-200 text-sm rounded-md p-2 mb-4 text-center"
            aria-live="polite"
          >
            {error}
          </div>
        )}

        <h3 className="text-lg font-semibold text-center text-white mb-4">
          {step === 1 && "Step 1: Personal Info"}
          {step === 2 && "Step 2: Portfolio Upload"}
          {step === 3 && "Step 3: Business Table"}
          {step === 4 && "Step 4: Select Options"}
          {step === 5 && "Step 5: Review & Confirm"}
          {step === 6 && "Success!"}
        </h3>

        {step === 1 && (
          <PersonalInfo
            formData={formData}
            setFormData={setFormData}
            handleProceed={handleProceed}
            handleSocialLogin={(provider) =>
              console.log("Login with", provider)
            }
          />
        )}
        {step === 2 && (
          <Portfolio
            formData={formData}
            setFormData={setFormData}
            handleProceed={handleProceed}
          />
        )}
        {step === 3 && (
          <TablePage
            formData={formData}
            setFormData={setFormData}
            handleProceed={handleProceed}
          />
        )}
        {step === 4 && (
          <CheckboxesPage
            formData={formData}
            setFormData={setFormData}
            handleProceed={handleProceed}
          />
        )}
        {step === 5 && (
          <ReviewPage
            formData={formData}
            handlePrevious={handlePrevious}
            handleSubmit={handleProceed}
          />
        )}
        {step === 6 && (
          <SuccessPage closeForm={closeModal ?? (() => setStep(1))} />
        )}

        <div className="flex justify-between mt-6">
          {step > 1 && step < 6 && (
            <button
              onClick={handlePrevious}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-gray-700 to-gray-800 text-white 
                         shadow-md hover:shadow-lg transition-all duration-300 ease-in-out 
                         hover:from-gray-600 hover:to-gray-700 hover:scale-105 active:scale-95"
              aria-label="Go to previous step"
            >
              ← Previous
            </button>
          )}

          {step < 6 && (
            <button
              onClick={handleProceed}
              disabled={isSubmitting}
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold 
                         shadow-md hover:shadow-lg transition-all duration-300 ease-in-out 
                         hover:from-red-500 hover:to-red-600 hover:scale-105 active:scale-95 disabled:opacity-50"
              aria-label={step === 5 ? "Submit form" : "Proceed to next step"}
            >
              {isSubmitting
                ? "Processing..."
                : step === 5
                ? "Submit"
                : "Proceed →"}
            </button>
          )}
        </div>
      </div>

      <div className="w-full max-w-md p-4 mt-6">
        <ProgressBar step={step} totalSteps={6} />
      </div>
    </motion.div>
  );
};

export default GetDiagnostics;
