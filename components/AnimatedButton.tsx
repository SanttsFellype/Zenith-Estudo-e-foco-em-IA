import React, { FC, MouseEvent, ReactNode } from 'react';

interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

const AnimatedButton: FC<AnimatedButtonProps> = ({ children, onClick, className, ...props }) => {

  const createRipple = (event: MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();

    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - radius}px`;
    circle.style.top = `${event.clientY - rect.top - radius}px`;
    circle.classList.add("ripple");

    const existingRipple = button.querySelector(".ripple");
    if (existingRipple) {
      existingRipple.remove();
    }
    
    button.appendChild(circle);

    setTimeout(() => {
        if(circle.parentElement) {
            circle.remove();
        }
    }, 600); 

    if (onClick) {
      onClick(event);
    }
  };

  return (
    <button
      onClick={createRipple}
      className={`${className || ''} ripple-effect`}
      {...props}
    >
      {children}
    </button>
  );
};

export default AnimatedButton;