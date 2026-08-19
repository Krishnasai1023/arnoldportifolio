import React from 'react';

export default function PaperClip({ className = "" }) {
  return (
    <svg
      className={`w-8 h-16 pointer-events-none drop-shadow-md ${className}`}
      viewBox="0 0 32 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Paper clip metallic wire */}
      <path
        d="M12 56V14C12 8.47715 16.4772 4 22 4C27.5228 4 32 8.47715 32 14V46C32 53.732 25.732 60 18 60C10.268 60 4 53.732 4 46V18C4 13.5817 7.58172 10 12 10C16.4183 10 20 13.5817 20 18V42"
        stroke="#4a4d52"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 56V14C12 8.47715 16.4772 4 22 4C27.5228 4 32 8.47715 32 14V46C32 53.732 25.732 60 18 60C10.268 60 4 53.732 4 46V18C4 13.5817 7.58172 10 12 10C16.4183 10 20 13.5817 20 18V42"
        stroke="#d1d5db"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
