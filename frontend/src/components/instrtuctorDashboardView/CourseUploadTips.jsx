import { Zap } from "lucide-react";

const TIPS = [
  "Set the Course Price option or make it free.",
  "Standard size for the course thumbnail is 1024×576.",
  "Video section controls the course overview video.",
  "Course Builder is where you create & organize a course.",
  "Add Topics in the Course Builder section to create lessons, quizzes, and assignments.",
  "Information from the Additional Data section shows up on the course single page.",
  "Make Announcements to notify any important notes to all enrolled students at once.",
];

const CourseUploadTips = () => {
  return (
    <aside className="sticky top-6 hidden lg:block w-[360px] shrink-0 rounded-lg border border-[#2C333F] bg-[#161D29] p-6">
      <div className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#F1F2FF]">
        <Zap size={18} className="fill-[#FFD60A] text-[#FFD60A]" />
        <h3>Course Upload Tips</h3>
      </div>

      <ul className="ml-5 list-disc space-y-3 text-xs leading-5 text-[#F1F2FF]/90">
        {TIPS.map((tip, index) => (
          <li key={index}>{tip}</li>
        ))}
      </ul>
    </aside>
  );
};

export default CourseUploadTips;