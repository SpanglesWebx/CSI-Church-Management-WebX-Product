import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { URL } from "../App";
import axios from "axios";


function Login() {
  const navigate = useNavigate();

  // UI states
  const [tab, setTab] = useState("login"); // "login" | "signup"
  const [PasswordVisible, setPasswordVisible] = useState(false);
  const [Response, setResponse] = useState(false);
  const [ResponseMessage, setResponseMessage] = useState("");
  const [ResponseColor, setResponseColor] = useState("");

  // Signup states
  const [memberId, setMemberId] = useState("");
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [otpTimer, setOtpTimer] = useState(0);
  const [memberResponse, setMemberResponse] = useState("");



  const handleLogin = async (event) => {
  event.preventDefault();
  const data = {
    username: event.target.username.value,
    password: event.target.password.value,
  };
  try {
    const response = await axios.post(`${URL}/login`, data);
    window.localStorage.setItem("token", response.data.token);

    const payload = JSON.parse(atob(response.data.token.split(".")[1]));
    const roles = payload.roles || [];

    setResponse(true);
    setResponseMessage("Login Successful.");
    setResponseColor("text-green-600");

    setTimeout(() => {
      if (roles.includes("member")) navigate("/admin/dashmember");
      else navigate("/admin/dashboard");
    }, 1000);

  } catch (error) {
    console.error(error);
    setResponse(true);
    setResponseColor("text-red-600");
    setResponseMessage("Login Failed!");
  } finally {
    setTimeout(() => setResponse(false), 2000);
  }
};


  // ------------------- SIGNUP -------------------
  // Step 1: Check Member ID & send OTP
  // const handleCheckMember = async (e) => {
  //   e.preventDefault();
  //   if (!memberId) return;
  //   setMemberResponse("Fetching member details...");
  //   try {
  //     const res = await axios.post(`${URL}/signup-request`, { member_id: memberId });
  //     setEmail(res.data.email);
  //     setOtpSent(true);
  //     setOtpTimer(90); // 90 sec countdown
  //     setMemberResponse("Member found. Sending OTP...");
  //   } catch (err) {
  //     setMemberResponse(err.response?.data?.message || "Member not found");
  //   }
  // };

  const handleCheckMember = async (e) => {
  e.preventDefault();
  if (!memberId) return;
  setMemberResponse("Fetching member details...");
  try {
    const res = await axios.post(`${URL}/signup-request`, { member_id: memberId });
    setEmail(res.data.email);
    setOtpSent(true);
    setOtpTimer(90); // 90 sec countdown
    setMemberResponse(`Enter the 6-digit OTP sent to ${res.data.email} to verify`);
  } catch (err) {
    setMemberResponse(err.response?.data?.message || "Member not found");
  }
};


  // Step 2: OTP timer countdown
  useEffect(() => {
    if (otpTimer <= 0) return;
    const timer = setInterval(() => {
      setOtpTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [otpTimer]);

  // Step 3: Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp) return;
    setMemberResponse("Verifying OTP...");
    try {
      await axios.post(`${URL}/verify-otp`, { member_id: memberId, otp });
      setOtpVerified(true);
      setMemberResponse("OTP verified successfully. Enter password below.");
    } catch (err) {
      setMemberResponse(err.response?.data?.message || "Invalid OTP");
    }
  };

  // Step 4: Complete signup
  const handleCompleteSignup = async () => {
    if (!password) return;
    try {
      await axios.post(`${URL}/complete-signup`, { member_id: memberId, password });
      setResponse(true);
      setResponseMessage("Signup successful! Please login.");
      setResponseColor("text-green-600");
      setTimeout(() => setTab("login"), 1500);
    } catch (err) {
      setResponse(true);
      setResponseMessage(err.response?.data?.message || "Signup failed!");
      setResponseColor("text-red-600");
    }
  };

  // ------------------- PASSWORD VALIDATION -------------------
  const isPasswordValid = () => {
    return password.length >= 6 && /[A-Za-z]/.test(password) && /\d/.test(password);
  };

  return (
    <section className="bg-[url('./assets/login-bg-min.png')] bg-cover bg-center bg-no-repeat bg-lavender--600 w-screen h-screen flex-col flex items-center justify-center">
      <div className="w-full max-w-xs p-8 bg-white border border-gray-200 shadow 2xl:max-w-lg lg:max-w-sm xl:max-w-md lg:p-10 xl:p-12 rounded-3xl sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">

        {/* Tab Switch */}
        <div className="flex justify-around mb-6">
          <button
            className={`px-4 py-2 font-semibold ${tab === "login" ? "text-lavender--600 border-b-2 border-lavender--600" : "text-gray-400"}`}
            onClick={() => setTab("login")}
          >
            Login
          </button>
          <button
            className={`px-4 py-2 font-semibold ${tab === "signup" ? "text-lavender--600 border-b-2 border-lavender--600" : "text-gray-400"}`}
            onClick={() => setTab("signup")}
          >
            Signup
          </button>
        </div>

        {/* ------------------- LOGIN FORM ------------------- */}
        {tab === "login" && (
          <form onSubmit={handleLogin} className="space-y-6">
            <h5 className="text-xl font-bold text-center text-lavender--600 dark:text-white">
              LOG IN
            </h5>
            <div className="relative">
              <input
                type="text"
                name="username"
                id="username"
                autoComplete="username"
                className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-lavender--600 peer"
                placeholder=" "
                required
              />
              <label htmlFor="username" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 left-2">
                Member ID
              </label>
            </div>
            <div className="relative">
              <input
                type={PasswordVisible ? "text" : "password"}
                name="password"
                id="password"
                className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-lavender--600 peer"
                placeholder=" "
                required
              />
              <label htmlFor="password" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 left-2">
                Password
              </label>
              <div className="absolute inset-y-0 right-0 flex items-center pr-5 text-sm leading-5">
                {PasswordVisible ? (
                  <i onClick={() => setPasswordVisible(false)} className="fa-solid fa-eye text-lavender--600 hover:cursor-pointer"></i>
                ) : (
                  <i onClick={() => setPasswordVisible(true)} className="fa-solid fa-eye-slash text-lavender--600 hover:cursor-pointer"></i>
                )}
              </div>
            </div>
            <div className="my-5 text-center">
              {Response && <p className={`${ResponseColor} font-semibold text-sm`}>{ResponseMessage}</p>}
            </div>
            <button type="submit" className="w-full text-white bg-lavender--600 font-medium rounded-lg text-base px-5 py-2.5">
              Login
            </button>
          </form>
        )}

        {/* ------------------- SIGNUP FORM ------------------- */}
        {tab === "signup" && (
          <form className="space-y-6">
            <h5 className="text-xl font-bold text-center text-lavender--600">SIGN UP</h5>

            {/* Step 1: Enter Member ID */}
            <div className="relative">
              <input
                type="text"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-lavender--600 peer"
                placeholder=" "
                required
              />
              <label className="absolute text-sm text-gray-500 transform -translate-y-4 scale-75 top-2 left-2">
                Member ID
              </label>
            </div>

            {memberResponse && (
              <p className="text-sm text-red-600 mt-1">{memberResponse}</p>
            )}

            {!otpSent && (
              <button
                onClick={handleCheckMember}
                className="w-full text-white bg-lavender--600 font-medium rounded-lg text-base px-5 py-2.5"
              >
                Send OTP
              </button>
            )}

            {/* Step 2: OTP input */}
            {otpSent && !otpVerified && (
              <>
                <div className="relative">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300"
                    placeholder="Enter OTP"
                    maxLength={6}
                  />
                </div>
                <div className="flex justify-between items-center">
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    className="text-white bg-lavender--600 font-medium rounded-lg px-5 py-2.5 text-base"
                  >
                    Verify OTP
                  </button>
                  <span className="text-sm text-gray-500">
                    {otpTimer > 0 ? `Resend OTP in ${otpTimer}s` : "You can resend OTP"}
                  </span>
                </div>
              </>
            )}

            {/* Step 3: Password input */}
            {otpVerified && (
              <>
                <div className="relative">
                  <input
                    type={PasswordVisible ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300"
                    placeholder="Create Password"
                  />
                </div>

                {/* Password Validation */}
                <div className="mt-2 text-sm space-y-1">
                  <p className={`${password.length >= 6 ? 'text-green-600' : 'text-red-600'}`}>
                    {password.length >= 6 ? '✔' : '✖'} Minimum 6 characters
                  </p>
                  <p className={`${/[A-Za-z]/.test(password) ? 'text-green-600' : 'text-red-600'}`}>
                    {/[A-Za-z]/.test(password) ? '✔' : '✖'} At least 1 alphabet
                  </p>
                  <p className={`${/\d/.test(password) ? 'text-green-600' : 'text-red-600'}`}>
                    {/\d/.test(password) ? '✔' : '✖'} At least 1 number
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!isPasswordValid()}
                  onClick={handleCompleteSignup}
                  className={`w-full text-white font-medium rounded-lg text-base px-5 py-2.5 ${isPasswordValid() ? 'bg-lavender--600' : 'bg-gray-400 cursor-not-allowed'}`}
                >
                  Complete Signup
                </button>
              </>
            )}

            <div className="my-5 text-center">
              {Response && <p className={`${ResponseColor} font-semibold text-sm`}>{ResponseMessage}</p>}
            </div>
          </form>
        )}

      </div>
    </section>
  );
}

export default Login;

