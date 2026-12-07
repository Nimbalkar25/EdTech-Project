import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { SquarePen } from "lucide-react";
import Loader from "../components/common/Loader";

const MyProfile = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useSelector((state) => state.auth);

  if (authLoading) {
    return <Loader text="Loading profile..." />;
  }

  const firstName = user?.firstName || "User";
  const lastName = user?.lastName || "";
  const fullName =
    user?.displayName || `${firstName} ${lastName}`.trim() || "User";
  const email = user?.email || "Not provided";
  const phoneNumber =
    user?.phoneNumber != null && String(user.phoneNumber).trim() !== ""
      ? String(user.phoneNumber)
      : "Add Contact Number";

  const initialsAvatar = `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(
    fullName
  )}`;
  const avatarUrl = user?.avatar?.url || initialsAvatar;

  return (
    <div className="space-y-6">
      {/* Card 1: Avatar + Name + Email */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-[#2C333F] bg-[#161D29] p-6 sm:px-8">
        <div className="flex items-center gap-4">
          <img
            src={avatarUrl}
            alt={fullName}
            onError={(e) => {
              e.currentTarget.src = initialsAvatar;
            }}
            className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full object-cover border border-[#2C333F] bg-[#000814]"
          />
          <div>
            <h2 className="text-lg font-semibold text-[#F1F2FF]">
              {fullName}
            </h2>
            <p className="text-sm text-[#838894]">{email}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/dashboard/update-profile")}
          className="self-start sm:self-center inline-flex items-center gap-2 rounded-lg bg-[#FFD60A] px-4 py-2 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer"
        >
          <SquarePen size={16} />
          Edit
        </button>
      </div>

      {/* Card 2: Personal Details */}
      <div className="rounded-lg border border-[#2C333F] bg-[#161D29] p-6 sm:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-[#F1F2FF]">
            Personal Details
          </h2>

          <button
            type="button"
            onClick={() => navigate("/dashboard/update-profile")}
            className="inline-flex items-center gap-2 rounded-lg bg-[#FFD60A] px-4 py-2 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer"
          >
            <SquarePen size={16} />
            Edit
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 max-w-[540px]">
          <div>
            <p className="text-xs text-[#6E727F] mb-1">First Name</p>
            <p className="text-sm font-medium text-[#F1F2FF]">{firstName}</p>
          </div>

          <div>
            <p className="text-xs text-[#6E727F] mb-1">Last Name</p>
            <p className="text-sm font-medium text-[#F1F2FF]">
              {lastName || "—"}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#6E727F] mb-1">Email</p>
            <p className="text-sm font-medium text-[#838894]">{email}</p>
          </div>

          <div>
            <p className="text-xs text-[#6E727F] mb-1">Phone Number</p>
            <p className="text-sm font-medium text-[#F1F2FF]">{phoneNumber}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;