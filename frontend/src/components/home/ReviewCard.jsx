import React from 'react';
import { Star } from 'lucide-react';

const ReviewCard = ({ profileImg, userName, email, review, rating = 0 }) => {
  const fallbackAvatar = `https://api.dicebear.com/5.x/initials/svg?seed=${encodeURIComponent(
    userName?.trim() || 'Student'
  )}`;

  return (
    <div className="w-full h-full bg-[#161D29] p-4 sm:p-5 rounded-md border border-[#2C333F]/40 flex flex-col justify-between gap-3.5 sm:gap-4 text-[14px] text-[#F1F2FF] min-h-[175px] sm:min-h-[190px] transition-colors duration-200 hover:border-[#2C333F]">
      {/* Top: Avatar + Name + Email */}
      <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
        <img
          src={profileImg || fallbackAvatar}
          alt={userName || 'Learner'}
          onError={(e) => {
            e.currentTarget.src = fallbackAvatar;
          }}
          className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover shrink-0 bg-[#2C333F]"
        />
        <div className="flex flex-col min-w-0 flex-1">
          <h3 className="font-semibold text-[#F1F2FF] text-[14px] sm:text-[15px] leading-tight truncate">
            {userName || 'Anonymous Learner'}
          </h3>
          <p className="text-[11px] sm:text-[12px] font-medium text-[#585D69] mt-0.5 truncate">
            {email}
          </p>
        </div>
      </div>

      {/* Middle: Review Text */}
      <p className="font-medium text-[#DBDDEA] text-[13px] leading-relaxed line-clamp-3 break-words">
        {review}
      </p>

      {/* Bottom: Numeric Rating + 5 Dynamic Stars */}
      <div className="flex items-center gap-2 sm:gap-2.5 mt-auto pt-1">
        <span className="font-semibold text-[#E7C009] text-[14px] sm:text-[15px]">
          {Number(rating).toFixed(1)}
        </span>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((starIndex) => (
            <Star
              key={starIndex}
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                starIndex <= Math.round(rating)
                  ? 'fill-[#E7C009] text-[#E7C009]'
                  : 'fill-[#424854] text-[#424854]'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;