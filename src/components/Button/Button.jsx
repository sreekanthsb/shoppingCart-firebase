import React from 'react';
import './button.scss';

function Button({ children, className, ...otherProps }) {
  return (
    <button type={otherProps.type} {...otherProps} className={`btn ${className}`}>
      {children}
    </button>
  );
}

export default Button;


