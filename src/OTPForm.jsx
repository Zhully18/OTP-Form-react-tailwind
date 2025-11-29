import React, { useState } from "react";

const OTPForm = () => {
  // Store the 4 digits of the OTP in an array
  const [otp, setOtp] = useState(["", "", "", ""]);

  // Handles each input change
  const handleChange = (value, index) => {
    // Allow only one digit (0–9)
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value; // Update the specific OTP box
      setOtp(newOtp);

      // Automatically move to the next input if not empty
      if (value && index < 3) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  return (
    // Full-screen container with centered form
    <div className="w-full h-screen bg-gray-200 flex items-center justify-center">

      {/* Main OTP form box */}
      <form className="w-[380px] bg-white shadow-xl rounded-lg p-10 flex flex-col items-center gap-5 relative">        

        {/* Form title */}
        <h2 className="text-2xl font-semibold">OTP Verification</h2>

        {/* Small message */}
        <p className="text-center text-gray-600">
          Enter the 4 digit pin sent to your email
        </p>

        {/* OTP input boxes */}
        <div className="flex items-center justify-center gap-3">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              id={`otp-${idx}`}               // Unique ID for auto-focus logic
              type="text"
              maxLength="1"                   // Only one digit allowed
              value={digit}
              onChange={(e) => handleChange(e.target.value, idx)}
              className="w-10 h-10 rounded-lg bg-gray-200 text-center text-lg outline-none 
                         transition focus:bg-indigo-100"
            />
          ))}
        </div>

        {/* Verify button */}
        <button
          id="verifyBtn"
          className="w-full h-11 bg-[#010953] text-white rounded-lg font-semibold text-sm"
        >
          Verify Pin
        </button>

        {/* Resend text */}
        <p className="text-gray-700 text-sm hover:underline">Didn't receive the code?</p>

        {/* Resend button */}
        <button
          type="button"
          id="resendCode"
          className="text-[#1877f2] font-semibold text-base"
        >
          Resend Code
        </button>
      </form>
    </div>
  );
};

export default OTPForm;
