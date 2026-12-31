import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Signup from '../components/common/Signup'
import Login from '../components/common/Login'
import UpdatePassword from '../components/user/ResetPassword'
import Home from '../components/home/Home'
import DashboardLayout from '../dashboard/DashboardLayout'
import MyProfile from '../dashboard/MyProfile'
import UpdateProfile from '../dashboard/UpdateProfile'
import MyCourses from '../dashboard/MyCourses'
import ScrollToTop from '../components/common/ScrollToTop'
import AddCourse from '../components/instrtuctorDashboardView/AddCourse'
import EnrolledCourses from '../components/studentDashboardView/EnrolledCourses'
import ViewCourse from '../components/studentDashboardView/ViewCourse'


const Approutes = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path='/' element={<Navigate to="/login" replace />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/login' element={<Login />} />
        <Route path='/home' element={<Home />} />

        {/* Dashboard Layout + Nested Child Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          {/* Default view when navigating to /dashboard */}
          <Route index element={<Navigate to="my-profile" replace />} />
          <Route path="my-profile" element={<MyProfile />} />
          <Route path="update-profile" element={<UpdateProfile />} />
          <Route path="add-course" element={<AddCourse />} />
          <Route path="edit-course/:courseId" element={<AddCourse />} />
          <Route path="my-courses" element={<MyCourses />} />
          <Route path="enrolled-courses" element={<EnrolledCourses />} />
          <Route
            path="settings"
            element={
              <div className="rounded-lg border border-[#2C333F] bg-[#161D29] p-6 sm:px-8">
                <h2 className="text-lg font-semibold text-[#F1F2FF] mb-1">
                  Account Settings
                </h2>
                <p className="text-sm text-[#838894]">
                  Additional preferences and notifications will be available here soon.
                </p>
              </div>
            }
          />

        </Route>


        <Route path="/view-course/:courseId" element={<ViewCourse />} />
        <Route
          path="/view-course/:courseId/section/:sectionId/sub-section/:subSectionId"
          element={<ViewCourse />}
        />

        <Route path="/reset-password/:token" element={<UpdatePassword />} />

        {/* 404 Wildcard Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  )
}

export default Approutes
