import { useState } from 'react';

export const useSubmitBrief = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");

  const submitBrief = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage("");

    try {
      // Use the API URL from environment variables
      const apiUrl = import.meta.env.VITE_API_BASE_URL;
      
      if (!apiUrl) {
        throw new Error("API URL is not defined in .env file.");
      }

      const response = await fetch(`${apiUrl}/mail/brief.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        let errorData = {};
        try {
          errorData = await response.json();
        } catch (e) {
          // ignore parsing error if response is not JSON
        }
        throw new Error(errorData.message || "Failed to submit brief. Please try again.");
      }

      setSubmitStatus("success");
      return { success: true };
    } catch (error) {
      console.error("Submission error:", error);
      setErrorMessage(error.message || "An unexpected error occurred.");
      setSubmitStatus("error");
      return { success: false, error: error.message };
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetStatus = () => {
    setSubmitStatus(null);
    setErrorMessage("");
  };

  return { submitBrief, isSubmitting, submitStatus, errorMessage, resetStatus };
};
