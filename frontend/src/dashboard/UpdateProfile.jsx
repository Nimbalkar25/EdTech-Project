import React, { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { endpoints } from "../utils/api";
import { apiConnector } from "../utils/apiConnector";
import { setCredentials, logout } from "../slices/authSlices";
import Loader from "../components/common/Loader";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const ModernDatePicker = ({ value, onChange, maxDate }) => {
  const [open, setOpen] = useState(false);
  const pickerRef = useRef(null);

  const selectedDate = useMemo(() => {
    if (!value) return null;
    const [y, m, d] = value.split("-").map(Number);
    return y && m && d ? new Date(y, m - 1, d) : null;
  }, [value]);

  const [viewYear, setViewYear] = useState(
    selectedDate ? selectedDate.getFullYear() : 2000
  );
  const [viewMonth, setViewMonth] = useState(
    selectedDate ? selectedDate.getMonth() : 0
  );

  useEffect(() => {
    if (selectedDate) {
      setViewYear(selectedDate.getFullYear());
      setViewMonth(selectedDate.getMonth());
    }
  }, [selectedDate]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const currentYear = new Date().getFullYear();
  const years = useMemo(() => {
    const list = [];
    for (let y = currentYear; y >= 1950; y--) list.push(y);
    return list;
  }, [currentYear]);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const formatDisplay = (val) => {
    if (!val) return "";
    const [y, m, d] = val.split("-");
    return `${d}-${m}-${y}`;
  };

  const handleSelectDay = (day) => {
    const yyyy = String(viewYear);
    const mm = String(viewMonth + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    onChange(`${yyyy}-${mm}-${dd}`);
    setOpen(false);
  };

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className="relative" ref={pickerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between rounded-lg bg-[#2C333F] px-3.5 py-2.5 text-sm transition cursor-pointer border ${
          open
            ? "border-[#FFD60A] ring-1 ring-[#FFD60A]"
            : "border-transparent hover:border-[#424854]"
        }`}
      >
        <span className={value ? "text-[#F1F2FF]" : "text-[#838894]"}>
          {value ? formatDisplay(value) : "dd-mm-yyyy"}
        </span>
        <Calendar size={16} className="text-[#999DAA] mr-0.5 shrink-0" />
      </button>

      {open && (
        <div className="absolute left-0 mt-2 w-72 rounded-xl border border-[#2C333F] bg-[#161D29] p-4 shadow-2xl z-50">
          <div className="flex items-center justify-between gap-1.5 mb-3">
            <button
              type="button"
              onClick={prevMonth}
              className="p-1.5 rounded-lg text-[#AFB2BF] hover:bg-[#2C333F] hover:text-[#F1F2FF] transition cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex items-center gap-1.5">
              <div className="relative">
                <select
                  value={viewMonth}
                  onChange={(e) => setViewMonth(Number(e.target.value))}
                  className="appearance-none rounded-md bg-[#2C333F] pl-2.5 pr-6 py-1 text-xs font-medium text-[#F1F2FF] focus:outline-none focus:ring-1 focus:ring-[#FFD60A] cursor-pointer"
                >
                  {MONTHS.map((m, idx) => (
                    <option key={m} value={idx}>
                      {m}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={12}
                  className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-[#999DAA]"
                />
              </div>

              <div className="relative">
                <select
                  value={viewYear}
                  onChange={(e) => setViewYear(Number(e.target.value))}
                  className="appearance-none rounded-md bg-[#2C333F] pl-2.5 pr-6 py-1 text-xs font-medium text-[#F1F2FF] focus:outline-none focus:ring-1 focus:ring-[#FFD60A] cursor-pointer"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={12}
                  className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-[#999DAA]"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={nextMonth}
              className="p-1.5 rounded-lg text-[#AFB2BF] hover:bg-[#2C333F] hover:text-[#F1F2FF] transition cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-7 text-center text-[11px] font-medium text-[#838894] mb-1.5">
            {DAYS.map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
              <div key={`empty-${idx}`} />
            ))}

            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const iso = `${viewYear}-${String(viewMonth + 1).padStart(
                2,
                "0"
              )}-${String(day).padStart(2, "0")}`;
              const isSelected = value === iso;
              const isDisabled = maxDate ? iso > maxDate : false;

              return (
                <button
                  key={day}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleSelectDay(day)}
                  className={`h-8 w-8 mx-auto rounded-lg font-medium transition ${
                    isSelected
                      ? "bg-[#FFD60A] text-[#000814] font-semibold shadow-sm"
                      : isDisabled
                      ? "text-[#424854] cursor-not-allowed"
                      : "text-[#DBDDEA] hover:bg-[#2C333F] hover:text-white cursor-pointer"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {value && (
            <div className="mt-3 pt-2.5 border-t border-[#2C333F] flex justify-end">
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="text-xs text-[#838894] hover:text-[#FFD60A] transition cursor-pointer"
              >
                Clear date
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const UpdateProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, loading: authLoading } = useSelector((state) => state.auth);
  const fileInputRef = useRef(null);
  const { UPDATE_AVATAR, UPDATE_PROFILE, DELETE_ACCOUNT } = endpoints;

  const fullName =
    user?.displayName ||
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
    "User";
  const initialsAvatar = `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(
    fullName
  )}`;

  const initialProfile = useMemo(() => {
    const details = user?.additionalDetails || {};
    const rawDob = user?.dateOfBirth || details?.dateOfBirth || "";
    const rawPhone =
      user?.phoneNumber ?? details?.phoneNumber ?? details?.contactNumber ?? "";

    return {
      displayName: fullName,
      profession: user?.profession || details?.profession || "Developer",
      dateOfBirth: rawDob ? String(rawDob).slice(0, 10) : "",
      gender: user?.gender || details?.gender || "Male",
      countryCode: "+91",
      phoneNumber:
        rawPhone !== null && rawPhone !== undefined ? String(rawPhone) : "",
      about: user?.about || details?.about || "",
    };
  }, [user, fullName]);

  const [imagePreview, setImagePreview] = useState(
    user?.avatar?.url || initialsAvatar
  );
  const [selectedFile, setSelectedFile] = useState(null);
  const [profileForm, setProfileForm] = useState(initialProfile);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    changePassword: "",
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [showDeletePassword, setShowDeletePassword] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);

  useEffect(() => {
    if (!user) return;
    setProfileForm(initialProfile);
    if (!selectedFile) {
      setImagePreview(user.avatar?.url || initialsAvatar);
    }
  }, [user, initialProfile, initialsAvatar, selectedFile]);

  const openDeleteModal = () => {
    setDeletePassword("");
    setShowDeletePassword(false);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    if (deletingAccount) return;
    setShowDeleteModal(false);
    setDeletePassword("");
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();

    if (!deletePassword.trim()) {
      toast.error("Please enter your password to confirm account deletion.");
      return;
    }

    try {
      setDeletingAccount(true);

      const res = await apiConnector("DELETE", DELETE_ACCOUNT, {
        enteredPassword: deletePassword,
      });

      if (!res?.data?.success) {
        throw new Error(res?.data?.message || "Failed to delete account");
      }

      toast.success(res?.data?.message || "Account deleted successfully.");
      setShowDeleteModal(false);
      dispatch(logout());
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Incorrect password or unable to delete account."
      );
    } finally {
      setDeletingAccount(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Avatar size must not exceed 2 MB.");
      return;
    }

    if (imagePreview?.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleImageRemove = () => {
    if (imagePreview?.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }
    setSelectedFile(null);
    setImagePreview(user?.avatar?.url || initialsAvatar);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    if (name === "phoneNumber") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setProfileForm((prev) => ({ ...prev, phoneNumber: digitsOnly }));
      return;
    }
    setProfileForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveAll = async (e) => {
    e.preventDefault();

    const isAvatarChanged = selectedFile !== null;

    const changedFields = {};
    if (profileForm.displayName.trim() !== initialProfile.displayName.trim()) {
      changedFields.displayName = profileForm.displayName.trim();
    }
    if (profileForm.profession !== initialProfile.profession) {
      changedFields.profession = profileForm.profession;
    }
    if (profileForm.dateOfBirth !== initialProfile.dateOfBirth) {
      changedFields.dateOfBirth = profileForm.dateOfBirth;
    }
    if (profileForm.gender !== initialProfile.gender) {
      changedFields.gender = profileForm.gender;
    }
    if (
      String(profileForm.phoneNumber).trim() !==
      String(initialProfile.phoneNumber).trim()
    ) {
      changedFields.phoneNumber = String(profileForm.phoneNumber).trim();
    }
    if (profileForm.about.trim() !== initialProfile.about.trim()) {
      changedFields.about = profileForm.about.trim();
    }

    const hasCurrent = passwordForm.currentPassword.trim() !== "";
    const hasNew = passwordForm.changePassword.trim() !== "";
    const isPasswordTouched = hasCurrent || hasNew;

    if (isPasswordTouched && (!hasCurrent || !hasNew)) {
      toast.error("Please enter both Current Password and Change Password.");
      return;
    }

    const isProfileOrPasswordChanged =
      Object.keys(changedFields).length > 0 || isPasswordTouched;

    if (!isAvatarChanged && !isProfileOrPasswordChanged) {
      toast.info("No changes to save.");
      return;
    }

    try {
      setLoading(true);
      let latestUser = user;

      if (isAvatarChanged) {
        const formData = new FormData();
        formData.append("avatar", selectedFile);

        const avatarRes = await apiConnector("PUT", UPDATE_AVATAR, formData, {
          "Content-Type": "multipart/form-data",
        });

        if (!avatarRes?.data?.success) {
          throw new Error(avatarRes?.data?.message || "Failed to update avatar");
        }
        latestUser = avatarRes.data.data;
        setSelectedFile(null);
      }

      if (isProfileOrPasswordChanged) {
        const payload = {
          ...changedFields,
          ...(isPasswordTouched && {
            currentPassword: passwordForm.currentPassword,
            changePassword: passwordForm.changePassword,
          }),
        };

        const profileRes = await apiConnector("PUT", UPDATE_PROFILE, payload);
        if (!profileRes?.data?.success) {
          throw new Error(
            profileRes?.data?.message || "Failed to update profile"
          );
        }
        latestUser = profileRes.data.data;
        setPasswordForm({ currentPassword: "", changePassword: "" });
      }

      dispatch(setCredentials({ user: latestUser }));
      toast.success("Changes saved successfully!");
      navigate("/dashboard/my-profile");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Something went wrong while saving."
      );
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return <Loader text="Loading profile..." />;
  }

  return (
    <>
      {loading && <Loader text="Saving changes..." />}

      <form onSubmit={handleSaveAll} className="space-y-6 pb-8">
        {/* Section 1: Change Profile Picture */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 rounded-lg border border-[#2C333F] bg-[#161D29] p-6 sm:px-8">
          <img
            src={imagePreview}
            alt={fullName}
            onError={(e) => {
              e.currentTarget.src = initialsAvatar;
            }}
            className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full object-cover border border-[#2C333F] bg-[#000814]"
          />

          <div className="space-y-2.5">
            <p className="text-sm font-medium text-[#F1F2FF]">
              Change Profile Picture
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp, image/avif"
              onChange={handleImageChange}
              className="hidden"
            />

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-lg bg-[#FFD60A] px-4 py-1.5 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer"
              >
                Change
              </button>

              {selectedFile && (
                <button
                  type="button"
                  onClick={handleImageRemove}
                  className="rounded-lg bg-[#2C333F] px-4 py-1.5 text-sm font-medium text-[#C5C7D4] hover:bg-[#373f4e] transition cursor-pointer"
                >
                  Cancel Selection
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Section 2: Profile Information */}
        <div className="rounded-lg border border-[#2C333F] bg-[#161D29] p-6 sm:px-8 space-y-5">
          <h2 className="text-lg font-semibold text-[#F1F2FF]">
            Profile Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Display Name */}
            <div>
              <label className="block text-xs text-[#DBDDEA] mb-1.5">
                Display Name
              </label>
              <input
                type="text"
                name="displayName"
                value={profileForm.displayName}
                onChange={handleProfileChange}
                placeholder="Enter display name"
                className="w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 text-sm text-[#F1F2FF] placeholder:text-[#838894] focus:outline-none focus:ring-1 focus:ring-[#FFD60A]"
              />
              <p className="mt-1 text-[11px] text-[#6E727F]">
                Name entered above will be used for all issued certificates.
              </p>
            </div>

            {/* Profession */}
            <div>
              <label className="block text-xs text-[#DBDDEA] mb-1.5">
                Profession
              </label>
              <div className="relative">
                <select
                  name="profession"
                  value={profileForm.profession}
                  onChange={handleProfileChange}
                  className="w-full appearance-none rounded-lg bg-[#2C333F] px-3.5 py-2.5 pr-11 text-sm text-[#F1F2FF] focus:outline-none focus:ring-1 focus:ring-[#FFD60A] cursor-pointer"
                >
                  <option value="Developer">Developer</option>
                  <option value="Student">Student</option>
                  <option value="Instructor">Instructor</option>
                  <option value="Designer">Designer</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#999DAA]"
                />
              </div>
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-xs text-[#DBDDEA] mb-1.5">
                Date of Birth
              </label>
              <ModernDatePicker
                value={profileForm.dateOfBirth}
                maxDate={new Date().toISOString().slice(0, 10)}
                onChange={(newDob) =>
                  setProfileForm((prev) => ({ ...prev, dateOfBirth: newDob }))
                }
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-xs text-[#DBDDEA] mb-1.5">
                Gender
              </label>
              <div className="flex items-center justify-between rounded-lg bg-[#2C333F] px-4 py-2.5 text-sm">
                {["Male", "Female", "Other"].map((option) => (
                  <label
                    key={option}
                    className="inline-flex items-center gap-2 cursor-pointer text-[#DBDDEA]"
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={option}
                      checked={profileForm.gender === option}
                      onChange={handleProfileChange}
                      className="accent-[#FFD60A] cursor-pointer"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs text-[#DBDDEA] mb-1.5">
                Phone Number
              </label>
              <div className="flex gap-2.5">
                <div className="relative w-24 shrink-0">
                  <select
                    name="countryCode"
                    value={profileForm.countryCode}
                    onChange={handleProfileChange}
                    className="w-full appearance-none rounded-lg bg-[#2C333F] pl-3 pr-8 py-2.5 text-sm text-[#F1F2FF] focus:outline-none focus:ring-1 focus:ring-[#FFD60A] cursor-pointer"
                  >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                  </select>
                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#999DAA]"
                  />
                </div>

                <input
                  type="tel"
                  name="phoneNumber"
                  value={profileForm.phoneNumber}
                  onChange={handleProfileChange}
                  placeholder="12345 67890"
                  className="w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 text-sm text-[#F1F2FF] placeholder:text-[#838894] focus:outline-none focus:ring-1 focus:ring-[#FFD60A]"
                />
              </div>
            </div>

            {/* About */}
            <div>
              <label className="block text-xs text-[#DBDDEA] mb-1.5">
                About
              </label>
              <input
                type="text"
                name="about"
                value={profileForm.about}
                onChange={handleProfileChange}
                placeholder="Enter Bio Details"
                className="w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 text-sm text-[#F1F2FF] placeholder:text-[#838894] focus:outline-none focus:ring-1 focus:ring-[#FFD60A]"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Password (Optional unless one field is filled) */}
        <div className="rounded-lg border border-[#2C333F] bg-[#161D29] p-6 sm:px-8 space-y-5">
          <h2 className="text-lg font-semibold text-[#F1F2FF]">Password</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Current Password */}
            <div>
              <label className="block text-xs text-[#DBDDEA] mb-1.5">
                Current Password{" "}
                {passwordForm.changePassword.trim() && (
                  <span className="text-[#EF476F]">*</span>
                )}
              </label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  name="currentPassword"
                  autoComplete="new-password"
                  required={Boolean(passwordForm.changePassword.trim())}
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter Current Password"
                  className="w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 pr-10 text-sm text-[#F1F2FF] placeholder:text-[#838894] focus:outline-none focus:ring-1 focus:ring-[#FFD60A]"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#838894] hover:text-[#F1F2FF] cursor-pointer"
                >
                  {showCurrentPassword ? (
                    <Eye size={17} />
                  ) : (
                    <EyeOff size={17} />
                  )}
                </button>
              </div>
            </div>

            {/* Change Password */}
            <div>
              <label className="block text-xs text-[#DBDDEA] mb-1.5">
                Change Password{" "}
                {passwordForm.currentPassword.trim() && (
                  <span className="text-[#EF476F]">*</span>
                )}
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  name="changePassword"
                  autoComplete="new-password"
                  required={Boolean(passwordForm.currentPassword.trim())}
                  value={passwordForm.changePassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter New Password"
                  className="w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 pr-10 text-sm text-[#F1F2FF] placeholder:text-[#838894] focus:outline-none focus:ring-1 focus:ring-[#FFD60A]"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#838894] hover:text-[#F1F2FF] cursor-pointer"
                >
                  {showNewPassword ? <Eye size={17} /> : <EyeOff size={17} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Delete Account */}
        <div className="flex items-start gap-4 rounded-lg border border-[#691432] bg-[#340019] p-6 sm:px-8">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#691432] text-[#EF476F]">
            <Trash2 size={22} />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-base font-semibold text-[#FFF1F1]">
              Delete Account
            </h2>
            <p className="text-xs text-[#FBC7D1] max-w-[520px] leading-relaxed">
              Would you like to delete account?
              <br />
              This account contains Paid Courses. Deleting your account will
              remove all the contain associated with it.
            </p>
            <button
              type="button"
              onClick={openDeleteModal}
              className="pt-1 text-xs italic font-medium text-[#D43D63] hover:text-[#EF476F] cursor-pointer"
            >
              I want to delete my account.
            </button>
          </div>
        </div>

        {/* Bottom Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate("/dashboard/my-profile")}
            className="rounded-lg bg-[#2C333F] px-5 py-2 text-sm font-medium text-[#C5C7D4] hover:bg-[#373f4e] transition cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-[#FFD60A] px-5 py-2 text-sm font-semibold text-[#000814] hover:bg-[#e6c200] transition cursor-pointer disabled:opacity-50"
          >
            Save
          </button>
        </div>
      </form>

      {showDeleteModal && (
        <div
          onClick={closeDeleteModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-[#2C333F] bg-[#161D29] p-6 shadow-2xl space-y-5"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#691432] text-[#EF476F]">
                  <Trash2 size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#F1F2FF]">
                    Delete Account
                  </h3>
                  <p className="text-xs text-[#838894]">
                    This action is permanent and cannot be undone.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={deletingAccount}
                className="text-[#838894] hover:text-[#F1F2FF] transition cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Warning Text */}
            <p className="text-xs text-[#AFB2BF] leading-relaxed">
              All your enrolled courses, progress, and profile data will be
              permanently removed. Enter your current password below to confirm.
            </p>

            {/* Password Input Form */}
            <form onSubmit={handleDeleteAccount} className="space-y-4">
              <div>
                <label className="block text-xs text-[#DBDDEA] mb-1.5">
                  Password <span className="text-[#EF476F]">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showDeletePassword ? "text" : "password"}
                    autoComplete="current-password"
                    autoFocus
                    required
                    value={deletePassword}
                    onChange={(e) => setDeletePassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 pr-10 text-sm text-[#F1F2FF] placeholder:text-[#838894] focus:outline-none focus:ring-1 focus:ring-[#EF476F]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowDeletePassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#838894] hover:text-[#F1F2FF] cursor-pointer"
                  >
                    {showDeletePassword ? (
                      <Eye size={17} />
                    ) : (
                      <EyeOff size={17} />
                    )}
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeDeleteModal}
                  disabled={deletingAccount}
                  className="rounded-lg bg-[#2C333F] px-4 py-2 text-sm font-medium text-[#C5C7D4] hover:bg-[#373f4e] transition cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={deletingAccount || !deletePassword.trim()}
                  className="rounded-lg bg-[#EF476F] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d9385e] transition cursor-pointer disabled:opacity-50"
                >
                  {deletingAccount ? "Deleting..." : "Delete Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default UpdateProfile;