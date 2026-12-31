const BASE_URL = import.meta.env.VITE_BASE_URL;
const INSTRUCTOR_URL = import.meta.env.VITE_INSTRUCTOR_BASE_URL;
const STUDENT_URL = import.meta.env.VITE_STUDENT_BASE_URL;

export const endpoints = {
    LOGIN_API: `${BASE_URL}/login`,
    LOGOUT_API: `${BASE_URL}/logout`,
    SIGNUP_API: `${BASE_URL}/signup`,
    VERIFY_EMAIL_API: `${BASE_URL}/verify-otp`,
    RESEND_OTP_API: `${BASE_URL}/resend-otp`,
    RESET_PASSWORD_LINK_API: `${BASE_URL}/reset-passwordLink`,
    RESETPASSWORD_API: `${BASE_URL}/reset-password`,
    FETCH_REVIEWS: `${BASE_URL}/reviews/fetchreview`,
    ADD_REVIEW: `${BASE_URL}/reviews/addreview`,
    GET_USER_DETAILS_API: `${BASE_URL}/profile/me`,
    UPDATE_PROFILE: `${BASE_URL}/edit/profile`,
    UPDATE_AVATAR: `${BASE_URL}/edit/avatar`,
    DELETE_ACCOUNT: `${BASE_URL}/delete`,
    GET_COURSES: `${INSTRUCTOR_URL}/course/getCourses`,
    GET_COURSE_BY_ID: (courseId) => `${INSTRUCTOR_URL}/course/getCourse/${courseId}`,

    // Course Delete APIs
    DELETE_COURSE_API: (courseId) =>
        `${INSTRUCTOR_URL}/course/deleteCourse/${courseId}`,
    DELETE_SECTION_API: (sectionId) =>
        `${INSTRUCTOR_URL}/course/deleteSection/${sectionId}`,

    // Course Edit APIs (for Course Wizard / Edit flow)
    EDIT_COURSE_API: (courseId) => `${INSTRUCTOR_URL}/course/${courseId}/editCourse`,
    EDIT_SECTION_API: (courseId, sectionId) =>
        `${INSTRUCTOR_URL}/course/${courseId}/editSection/${sectionId}`,
    EDIT_SUBSECTION_API: (courseId, subSectionId) =>
        `${INSTRUCTOR_URL}/course/${courseId}/editSubSection/${subSectionId}`,
    CREATE_COURSE_API: `${INSTRUCTOR_URL}/course/create`,
    CREATE_SECTION_API: (courseId) => `${INSTRUCTOR_URL}/course/${courseId}/createSection`,
    CREATE_SUBSECTION_API: (sectionId) => `${INSTRUCTOR_URL}/course/${sectionId}/createSubSection`,
    UPDATE_COURSE_STATUS_API: (courseId) => `${INSTRUCTOR_URL}/course/${courseId}/coursePublish`,
    DELETE_SUBSECTION_API: (courseId, subSectionId) =>
        `${INSTRUCTOR_URL}/course/deleteSubSection/${subSectionId}`,

    // Student Apis
    GET_ENROLLED_COURSES_API:`${STUDENT_URL}/getEnrolledCourses`,
    UPDATE_PROGRESS_OF_COURSE: `${STUDENT_URL}/course/progress`,
    REMOVE_COURSE: `${STUDENT_URL}/removeCourse`,
    GET_COURSE_PROGRESS: (courseId) => `${STUDENT_URL}/course/progress/${courseId}`,

}