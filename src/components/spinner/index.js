const FacebookSpinner = ({ className = "h-6 w-6 text-white" }) => (
    <svg
        viewBox="0 0 50 50"
        fill="none"
        aria-hidden="true"
        className={className}
        style={{
            display: "block",
            animation: "fbRotate 1s linear infinite",
        }}
    >
        <style>
            {`
                @keyframes fbRotate {
                    to { transform: rotate(360deg); }
                }

                @keyframes fbDash {
                    0% {
                        stroke-dasharray: 1, 150;
                        stroke-dashoffset: 0;
                    }
                    50% {
                        stroke-dasharray: 90, 150;
                        stroke-dashoffset: -35;
                    }
                    100% {
                        stroke-dasharray: 90, 150;
                        stroke-dashoffset: -124;
                    }
                }
            `}
        </style>

        <circle
            cx="25"
            cy="25"
            r="20"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            style={{
                strokeDasharray: "90, 150",
                animation: "fbDash 1.5s ease-in-out infinite",
            }}
        />
    </svg>
);
export default FacebookSpinner;