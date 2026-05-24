import React from "react";
import "./CustomInput.scss";
function CustomInput({ labelName, className, error, value, ...otherProps }) {
  return (
    <div className={`custom-input-container ${className}`}>
      {labelName && (
        <label htmlFor={labelName} className="custom-label">
          {labelName}
        </label>
      )}
      <div className="input-wrapper">
        <input
          className={`custom-input ${error ? "input-error" : ""}`}
          value={value}
          {...otherProps}
        />
        {otherProps.type === "text" && value && (
          <span
            className="clear-icon"
            onClick={() =>
              otherProps.onChange({
                target: { name: otherProps.name, value: "" },
              })
            }
          >
            ×
          </span>
        )}
      </div>
      {error && <span className="error-message">{error}</span>}
    </div>
  );
}

export default CustomInput;
