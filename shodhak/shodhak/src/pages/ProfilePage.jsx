import React from "react";
import Card from "../components/ui/Card.jsx"; // Your existing Card component

const interests = ["Technology", "Innovation", "Problem Solving"];

const ProfilePage = () => (
  <div className="max-w-5xl mx-auto py-16 px-6">
    <h2 className="text-4xl font-extrabold mb-10 text-gray-900">Your Profile</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Left: Personal Info Card */}
      <div className="bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center min-h-[480px]">
        <div className="bg-gray-200 rounded-full w-32 h-32 flex items-center justify-center text-5xl font-extrabold text-gray-600 mb-8">
          RS
        </div>
        <h3 className="text-3xl font-bold mb-2">Rahul Sharma</h3>
        <p className="text-lg text-gray-500 mb-6">12th Student</p>
        <div className="w-full mb-4">
          <label className="text-lg text-gray-500 mb-1 block">Profile Completion</label>
          <div className="w-full h-4 rounded-full bg-gray-100">
            <div className="h-4 rounded-full bg-blue-600 transition-all duration-400" style={{ width: "75%" }}></div>
          </div>
          <span className="text-md text-gray-400 mt-1 block text-right font-semibold">75%</span>
        </div>
        <div className="flex flex-col items-start w-full mt-6 text-gray-700 gap-3 text-lg">
          <div className="flex items-center">
            <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 12c2.21 0 4-1.79 4-4V6a4 4 0 10-8 0v2c0 2.21 1.79 4 4 4zM5 10a4 4 0 004-4V6a4 4 0 10-8 0v2c0 2.21 1.79 4 4 4z"></path><circle cx="12" cy="18" r="2"></circle><path d="M19 21v-2a7 7 0 10-14 0v2"></path></svg>
            rahul.sharma@email.com
          </div>
          <div className="flex items-center">
            <svg className="w-6 h-6 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M22 16.92V19a2 2 0 01-2 2A19.73 19.73 0 013 5a2 2 0 012-2h2.08a2 2 0 012 1.72c.13.71.34 1.42.65 2.11a2 2 0 01-.45 2.11l-1.27 1.27a16 16 0 005.89 5.89l1.27-1.27a2 2 0 012.11-.45 15.94 15.94 0 002.11.65A2 2 0 0121.92 16.92z"></path></svg>
            +91 98765 43210
          </div>
          <div className="flex items-center">
            <svg className="w-6 h-6 text-red-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 21c-8.28-7.36-8-13.09-8-13.09A8 8 0 0112 3a8 8 0 018 4.91S20.28 13.64 12 21z"></path></svg>
            New Delhi, Delhi
          </div>
        </div>
      </div>

      {/* Right: Academic Info Card */}
      <div className="bg-white rounded-2xl shadow-lg p-10 min-h-[480px]">
        <h4 className="text-2xl font-bold mb-3 text-gray-900">Academic Information</h4>
        <p className="text-lg text-gray-500 mb-8">
          Your current academic status and educational background
        </p>
        <div className="flex flex-wrap gap-4 mb-8">
          <span className="bg-gray-100 px-4 py-2 rounded-full text-lg font-semibold">12th</span>
          <span className="bg-gray-100 px-4 py-2 rounded-full text-lg font-semibold">CBSE</span>
          <span className="bg-blue-100 px-4 py-2 rounded-full text-lg font-semibold text-blue-800">Science</span>
        </div>
        <div className="mb-8">
          <h5 className="font-semibold text-lg text-gray-600 mb-2">School Details</h5>
          <p className="text-gray-800 text-lg">Delhi Public School</p>
          <p className="text-md text-gray-400">New Delhi, Delhi</p>
        </div>
        <div>
          <h5 className="font-semibold text-lg text-gray-600 mb-2">Interests</h5>
          <div className="flex gap-3 flex-wrap">
            {interests.map((interest) => (
              <span key={interest} className="bg-gray-200 px-4 py-2 rounded-lg text-lg font-medium">{interest}</span>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Summary Stats */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-16">
      <div className="bg-white rounded-xl shadow text-center py-10">
        <span className="text-4xl font-extrabold text-blue-700">3</span>
        <div className="mt-2 text-lg text-gray-500">Quizzes Taken</div>
      </div>
      <div className="bg-white rounded-xl shadow text-center py-10">
        <span className="text-4xl font-extrabold text-blue-700">12</span>
        <div className="mt-2 text-lg text-gray-500">Courses Explored</div>
      </div>
      <div className="bg-white rounded-xl shadow text-center py-10">
        <span className="text-4xl font-extrabold text-blue-700">5</span>
        <div className="mt-2 text-lg text-gray-500">Colleges Shortlisted</div>
      </div>
      <div className="bg-white rounded-xl shadow text-center py-10">
        <span className="text-4xl font-extrabold text-blue-700">2</span>
        <div className="mt-2 text-lg text-gray-500">Sessions Booked</div>
      </div>
    </div>
  </div>
);

export default ProfilePage;
