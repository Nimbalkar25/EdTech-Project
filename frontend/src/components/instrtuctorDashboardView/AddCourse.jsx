import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Check } from "lucide-react";
import { toast } from "react-toastify";
import { apiConnector } from "../../utils/apiConnector";
import { endpoints } from "../../utils/api";
import Loader from "../common/Loader";
import CourseInfoForm from "./CourseInfoForm";
import CourseBuilder from "./CourseBuilder";
import PublishCourse from "./PublishCourse";
import CourseUploadTips from "./CourseUploadTips";

const STEPS = [
  { id: 1, title: "Course Information" },
  { id: 2, title: "Course Builder" },
  { id: 3, title: "Publish" },
];

const AddCourse = () => {
  const { courseId } = useParams();
  const isEditMode = Boolean(courseId);

  const [step, setStep] = useState(1);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(isEditMode);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!courseId) return;

    const loadCourse = async () => {
      try {
        setLoading(true);
        const res = await apiConnector("GET", endpoints.GET_COURSE_BY_ID(courseId));
        if (!res?.data?.success) throw new Error(res?.data?.message);
        setCourse(res.data.data);
      } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to load course");
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [courseId,step]);

  if (loading) return <Loader text="Loading course details..." />;

  return (
    <div className="flex w-full items-start gap-6 xl:gap-8">
      {/* Left Side: Stepper + Active Form */}
      <div className="flex-1 min-w-0">
        {/* Progress Stepper (lines aligned to exact circle center) */}
        <div className="relative mb-8 flex w-full justify-between">
          {STEPS.map((item, idx) => {
            const isActive = step === item.id;
            const isCompleted = step > item.id;

            return (
              <div
                key={item.id}
                className="relative flex flex-1 flex-col items-center gap-2"
              >
                {/* Dashed connector line to the next step */}
                {idx < STEPS.length - 1 && (
                  <div
                    className={`absolute left-1/2 top-[18px] h-[1px] w-full border-b-2 border-dashed ${
                      step > item.id ? "border-[#FFD60A]" : "border-[#424854]"
                    }`}
                  />
                )}

                {/* Circle */}
                <button
                  type="button"
                  disabled
                  className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold transition ${
                    isActive
                      ? "border-[#FFD60A] bg-[#251400] text-[#FFD60A]"
                      : isCompleted
                      ? "border-[#FFD60A] bg-[#FFD60A] text-[#000814]"
                      : "border-[#2C333F] bg-[#161D29] text-[#838894]"
                  }`}
                >
                  {isCompleted ? <Check size={16} strokeWidth={2.5} /> : item.id}
                </button>

                {/* Label */}
                <p
                  className={`text-center text-xs ${
                    isActive || isCompleted ? "text-[#F1F2FF]" : "text-[#585D69]"
                  }`}
                >
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>

        {/* Active Step Component */}
        {step === 1 && (
          <CourseInfoForm
            course={course}
            isEditMode={isEditMode || Boolean(course?._id)}
            onSuccess={(savedCourse) => {
              setCourse(savedCourse);
              setStep(2);
            }}
          />
        )}

        {step === 2 && (
          <CourseBuilder
            course={course}
            setCourse={setCourse}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
          />
        )}

        {step === 3 && (
          <PublishCourse
            course={course}
            onBack={() => setStep(2)}
          />
        )}
      </div>

      {/* Right Side: Course Upload Tips Card */}
      <CourseUploadTips />
    </div>
  );
};

export default AddCourse;