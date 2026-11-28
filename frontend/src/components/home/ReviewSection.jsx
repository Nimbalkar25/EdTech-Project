import React, { useEffect, useState } from 'react';
import { endpoints } from '../../utils/api';
import ReviewCard from './ReviewCard';
import { apiConnector } from '../../utils/apiConnector';

const ReviewSection = () => {
  const { FETCH_REVIEWS } = endpoints;
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchAppReviews = async () => {
      try {
        setLoading(true);
        const response = await apiConnector('GET', FETCH_REVIEWS);

        if (response?.data?.success || response?.data?.siccess) {
          const resData = response.data.data;
          setReviews(Array.isArray(resData) ? resData : [resData]);
        }
      } catch (error) {
        console.error('Error fetching reviews:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppReviews();
  }, [FETCH_REVIEWS]);

  const visibleReviews = showAll ? reviews : reviews.slice(0, 4);

  return (
    <section className="bg-[#000814] py-12 sm:py-16 px-4 sm:px-8 lg:px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-[26px] sm:text-4xl font-bold text-[#F1F2FF] text-center mb-8 sm:mb-12 leading-tight">
          Reviews from other learners
        </h2>

        {/* Cards Container: Horizontal Slider on Mobile, Grid on sm+ */}
        {loading ? (
          <div className="w-full flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:overflow-visible sm:pb-0">
            {[1, 2, 3, 4].map((skeleton) => (
              <div
                key={skeleton}
                className="w-[82%] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none bg-[#161D29] border border-[#2C333F]/40 p-4 sm:p-5 min-h-[175px] sm:min-h-[190px] animate-pulse flex flex-col justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-[#2C333F]" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-28 bg-[#2C333F] rounded" />
                    <div className="h-2.5 w-36 bg-[#2C333F] rounded" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-full bg-[#2C333F] rounded" />
                  <div className="h-3 w-4/5 bg-[#2C333F] rounded" />
                </div>
                <div className="h-3.5 w-24 bg-[#2C333F] rounded" />
              </div>
            ))}
          </div>
        ) : visibleReviews.length > 0 ? (
          <div className="w-full flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:overflow-visible sm:pb-0">
            {visibleReviews.map((item) => (
              <div
                key={item._id}
                className="w-[82%] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none"
              >
                <ReviewCard
                  profileImg={item?.user?.avatar?.url}
                  userName={`${item?.user?.firstName || ''} ${item?.user?.lastName || ''}`.trim()}
                  email={item?.user?.email}
                  review={item?.review}
                  rating={item?.rating}
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[#838894] text-sm text-center">
            No reviews available yet.
          </p>
        )}

        {/* View All / Show Less Button (uncomment when needed) */}
        {/* {reviews.length > 4 && (
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="mt-8 sm:mt-10 px-6 py-2.5 rounded-lg text-[#000814] bg-[#FFD60A] text-sm font-semibold hover:scale-95 transition-all duration-200 cursor-pointer"
          >
            {showAll ? 'Show Less' : `View All (${reviews.length})`}
          </button>
        )} */}
      </div>
    </section>
  );
};

export default ReviewSection;