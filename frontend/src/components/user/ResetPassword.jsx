import React, { useState } from 'react';
import { apiConnector } from '../../utils/apiConnector';
import { endpoints } from '../../utils/api';
import HeadingSection from '../common/HeadingSection';
import { toast } from 'react-toastify';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, EyeClosed, EyeIcon } from 'lucide-react';
import Loader from '../common/Loader';
import CommonBtn from '../common/CommonBtn';
import UpdatePasswordSuccess from './UpdatePasswordSuccess';

const UpdatePassword = () => {
  const { token } = useParams();

  const [loading, setLoading] = useState(false);
  const [isResetComplete, setIsResetComplete] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: '',
  });

  const { newPassword, confirmPassword } = formData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Live password validation checklist
  const criteria = {
    hasLowercase: /[a-z]/.test(newPassword),
    hasUppercase: /[A-Z]/.test(newPassword),
    hasNumber: /\d/.test(newPassword),
    hasSpecial: /[^A-Za-z0-9]/.test(newPassword),
    hasMinLength: newPassword.length >= 8,
  };

  const isFormValid =
    criteria.hasLowercase &&
    criteria.hasUppercase &&
    criteria.hasNumber &&
    criteria.hasSpecial &&
    criteria.hasMinLength &&
    newPassword === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      toast.error('Please fill in both password fields.');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    if (!isFormValid) {
      toast.error('Please meet all password requirements.');
      return;
    }

    try {
      setLoading(true);

      const response = await apiConnector(
        'POST',
        `${endpoints.RESETPASSWORD_API}/${token}`,
        {
          newPassword,
          confirmPassword,
        }
      );

      if (response?.data?.success) {
        toast.success(response.data.message || 'Password reset successfully!');

        // Extract email from response or decode from JWT token payload
        let email = response?.data?.email || response?.data?.data?.email;
        if (!email && token && token.includes('.')) {
          try {
            const decoded = JSON.parse(atob(token.split('.')[1]));
            email = decoded?.email;
          } catch {
            // fallback
          }
        }

        setUserEmail(email || '');
        setIsResetComplete(true);
      } else {
        toast.error(response?.data?.message || 'Password reset failed.');
      }
    } catch (error) {
      console.error('Update Password Error:', error);
      toast.error(
        error?.response?.data?.message || 'Reset link has expired or is invalid.'
      );
    } finally {
      setLoading(false);
    }
  };

  const checklistItems = [
    { label: 'one lowercase character', valid: criteria.hasLowercase },
    { label: 'one special character', valid: criteria.hasSpecial },
    { label: 'one uppercase character', valid: criteria.hasUppercase },
    { label: '8 character minimum', valid: criteria.hasMinLength },
    { label: 'one number', valid: criteria.hasNumber, fullWidth: true },
  ];

  return (
    <div className="w-full min-h-[calc(100dvh-57px)] md:min-h-[calc(100dvh-111px)] flex items-center justify-center bg-[#000814] px-4 sm:px-6 py-8 sm:py-12">
      {loading && <Loader text="Updating your password..." />}

      <div className="w-full max-w-[420px] mx-auto flex flex-col justify-center">
        {isResetComplete ? (
          <UpdatePasswordSuccess email={userEmail} />
        ) : (
          <>
            <HeadingSection
              title="Choose new password"
              description="Almost done. Enter your new password and you're all set."
            />

            <form
              onSubmit={handleSubmit}
              className="mt-5 sm:mt-6 flex flex-col gap-4 sm:gap-5"
            >
              {/* New Password */}
              <div>
                <label className="block text-[13px] sm:text-[14px] text-[#F1F2FF]">
                  New password <span className="text-[#EF476F]">*</span>
                </label>
                <div className="relative mt-1.5 w-full">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="newPassword"
                    required
                    value={newPassword}
                    onChange={handleChange}
                    placeholder="********"
                    className="w-full rounded-lg bg-[#161D29] px-3.5 py-2.5 pr-11 text-[16px] sm:text-[14px] text-[#F1F2FF] placeholder:text-[#6E727F] outline-none border border-[#2C333F] focus:border-[#FFD60A] focus:ring-1 focus:ring-[#FFD60A] transition"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#838894] hover:text-[#F1F2FF] transition cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeIcon className="w-[18px] h-[18px]" />
                    ) : (
                      <EyeClosed className="w-[18px] h-[18px]" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm New Password */}
              <div>
                <label className="block text-[13px] sm:text-[14px] text-[#F1F2FF]">
                  Confirm new password <span className="text-[#EF476F]">*</span>
                </label>
                <div className="relative mt-1.5 w-full">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    required
                    value={confirmPassword}
                    onChange={handleChange}
                    placeholder="********"
                    className="w-full rounded-lg bg-[#161D29] px-3.5 py-2.5 pr-11 text-[16px] sm:text-[14px] text-[#F1F2FF] placeholder:text-[#6E727F] outline-none border border-[#2C333F] focus:border-[#FFD60A] focus:ring-1 focus:ring-[#FFD60A] transition"
                  />
                  <button
                    type="button"
                    aria-label={
                      showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                    }
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#838894] hover:text-[#F1F2FF] transition cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeIcon className="w-[18px] h-[18px]" />
                    ) : (
                      <EyeClosed className="w-[18px] h-[18px]" />
                    )}
                  </button>
                </div>
              </div>

              {/* Responsive Checklist Grid: 1 col on small phones, 2 cols on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-1 text-[12px] sm:text-[13px]">
                {checklistItems.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 transition-colors ${
                      item.fullWidth ? 'sm:col-span-2' : ''
                    } ${item.valid ? 'text-[#05A77B]' : 'text-[#6E727F]'}`}
                  >
                    <span
                      className={`flex w-4 h-4 shrink-0 items-center justify-center rounded-full transition-all ${
                        item.valid
                          ? 'bg-[#05A77B]'
                          : 'border border-[#474D57] bg-transparent'
                      }`}
                    >
                      {item.valid && (
                        <Check
                          strokeWidth={3.5}
                          className="w-2.5 h-2.5 text-[#000814]"
                        />
                      )}
                    </span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <CommonBtn type="submit" label="Reset Password" disabled={loading} />
              </div>
            </form>

            {/* Back to Login Link */}
            <div className="mt-5">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] text-[#F1F2FF] hover:text-[#FFD60A] transition cursor-pointer"
              >
                <ArrowLeft size={16} /> Back to login
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UpdatePassword;