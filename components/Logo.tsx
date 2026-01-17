
import React from 'react';

interface LogoProps {
  className?: string;
  color?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "w-8 h-8", color = "currentColor" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Shield Path */}
      <path 
        d="M50 5L15 20V45C15 68.3 29.8 89.8 50 95C70.2 89.8 85 68.3 85 45V20L50 5Z" 
        stroke={color} 
        strokeWidth="6" 
        strokeLinejoin="round"
      />
      
      {/* Center Circle with Keyhole */}
      <circle cx="50" cy="45" r="18" fill={color} />
      <path 
        d="M50 38C47.8 38 46 39.8 46 42C46 43.6 47 45 48.4 45.7L47 52H53L51.6 45.7C53 45 54 43.6 54 42C54 39.8 52.2 38 50 38Z" 
        fill="white" 
      />

      {/* Circuit Lines Left */}
      <path d="M36 40L28 35" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx="28" cy="35" r="2.5" fill={color} />
      
      <path d="M34 50L26 50" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx="26" cy="50" r="2.5" fill={color} />
      
      <path d="M36 60L28 65" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx="28" cy="65" r="2.5" fill={color} />

      {/* Circuit Lines Right */}
      <path d="M64 40L72 35" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx="72" cy="35" r="2.5" fill={color} />
      
      <path d="M66 50L74 50" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx="74" cy="50" r="2.5" fill={color} />
      
      <path d="M64 60L72 65" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx="72" cy="65" r="2.5" fill={color} />

      {/* Bottom Vertical Line */}
      <path d="M50 63V78" stroke={color} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
};

export default Logo;
