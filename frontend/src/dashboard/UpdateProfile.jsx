import React, { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Eye, EyeOff, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import { endpoints } from "../utils/api";
import { apiConnector } from "../utils/apiConnector";
import { setCredentials } from "../slices/authSlices";
import Loader from "../components/common/Loader";

const UpdateProfile = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user, loading: authLoading } = useSelector((state) => state.auth);
    const fileInputRef = useRef(null);
    const { UPDATE_AVATAR, UPDATE_PROFILE } = endpoints;

    const fullName =
        user?.displayName ||
        `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
        "User";
    const initialsAvatar = `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(
        fullName
    )}`;

    // Baseline snapshot from Redux `user` for dirty-checking on Save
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
            phoneNumber: rawPhone !== null && rawPhone !== undefined ? String(rawPhone) : "",
            about: user?.about || details?.about || "",
        };
    }, [user, fullName]);


    // Sync form when `user` finishes loading from Redux on page refresh
    useEffect(() => {
        console.log("Redux user on Edit page:", user);
        if (!user) return;
        setProfileForm(initialProfile);
        if (!selectedFile) {
            setImagePreview(user.avatar?.url || initialsAvatar);
        }
    }, [user, initialProfile, initialsAvatar]);

    // 1. Profile Picture State
    const [imagePreview, setImagePreview] = useState(
        user?.avatar?.url || initialsAvatar
    );
    const [selectedFile, setSelectedFile] = useState(null);

    // 2. Profile Information State
    const [profileForm, setProfileForm] = useState(initialProfile);

    // 3. Password State (keys match backend: currentPassword & changePassword)
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: "",
        changePassword: "",
    });
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [loading, setLoading] = useState(false);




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
        setProfileForm((prev) => ({ ...prev, [name]: value }));
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSaveAll = async (e) => {
        e.preventDefault();

        const isAvatarChanged = selectedFile !== null;

        // Collect ONLY modified profile fields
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

        // Compulsory ONLY if either password input was filled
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

            // API 1: Update Avatar ONLY if a new file was chosen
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

            // API 2: Update Profile / Password ONLY if at least one field changed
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
                            <select
                                name="profession"
                                value={profileForm.profession}
                                onChange={handleProfileChange}
                                className="w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 text-sm text-[#F1F2FF] focus:outline-none focus:ring-1 focus:ring-[#FFD60A]"
                            >
                                <option value="Developer">Developer</option>
                                <option value="Student">Student</option>
                                <option value="Instructor">Instructor</option>
                                <option value="Designer">Designer</option>
                                <option value="Data Scientist">Data Scientist</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        {/* Date of Birth */}
                        <div>
                            <label className="block text-xs text-[#DBDDEA] mb-1.5">
                                Date of Birth
                            </label>
                            <input
                                type="date"
                                name="dateOfBirth"
                                value={profileForm.dateOfBirth}
                                onChange={handleProfileChange}
                                className="w-full rounded-lg bg-[#2C333F] px-3.5 py-2.5 text-sm text-[#F1F2FF] focus:outline-none focus:ring-1 focus:ring-[#FFD60A] [color-scheme:dark]"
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
                                <select
                                    name="countryCode"
                                    value={profileForm.countryCode}
                                    onChange={handleProfileChange}
                                    className="w-20 shrink-0 rounded-lg bg-[#2C333F] px-2.5 py-2.5 text-sm text-[#F1F2FF] focus:outline-none focus:ring-1 focus:ring-[#FFD60A]"
                                >
                                    <option value="+91">+91</option>
                                    <option value="+1">+1</option>
                                    <option value="+44">+44</option>
                                </select>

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
                                    {showCurrentPassword ? <Eye size={17} /> : <EyeOff size={17} />}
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
                            onClick={() => {
                                // Trigger confirmation modal + deleteProfile API later
                            }}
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
        </>
    );
};

export default UpdateProfile;