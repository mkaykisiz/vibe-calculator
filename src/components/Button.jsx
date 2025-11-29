import React from 'react';

const Button = ({ children, onClick, variant = 'primary', type = 'button', ...props }) => {
    return (
        <button
            type={type}
            className={`btn btn-${variant}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
