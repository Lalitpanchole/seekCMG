import React from "react";

export default function Home({ item }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex items-center justify-center px-4 sm:px-8">
      
      <div className="w-full max-w-sm sm:max-w-md bg-gray-900/60 backdrop-blur
                      border border-white/10 rounded-2xl p-6 sm:p-8 text-center
                      shadow-xl">

        {/* Profile Image */}
        <img
          src={item?.photo}
          alt={item?.full_name}
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover mx-auto mb-6
                     ring-4 ring-indigo-600/40"
        />

        {/* Name */}
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-wide">
          {item?.full_name}
        </h1>

        {/* Role */}
        <h2 className="text-sm sm:text-base text-indigo-400 font-medium mt-1 mb-4">
          {item?.role}
        </h2>

        {/* Location */}
        {item?.location && (
          <p className="text-xs sm:text-sm text-gray-400 mb-6">
            📍 {item.location}
          </p>
        )}

        {/* Section Heading */}
        <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-2">
          About Me
        </h3>

        {/* Bio */}
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
          {item?.bio}
        </p>

        {/* LinkedIn */}
        {item?.linkedin_url && (
          <a
            href={item.linkedin_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2
                       text-sm sm:text-base font-medium text-white
                       bg-indigo-600 hover:bg-indigo-500
                       px-6 py-2.5 rounded-full transition-all
                       shadow-lg shadow-indigo-600/30"
          >
            LinkedIn →
          </a>
        )}

      </div>
    </div>
  );
}