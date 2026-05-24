import React from "react";
import SearchIcon from "../Icons/SearchIcon";

function CustomInnputGroup({
  labelName,
  className,
  error,
  value,

  leftButtonText,
  leftIcon,
  leftImg,
  rightButtonText,
  rightIcon,
  rightImg,
  ...otherProps
}) {
  return (
    <div className={`input-group-wrapper ${className}`}>
      {labelName && (
        <label htmlFor={labelName} className="custom-label">
          {labelName}
        </label>
      )}
      <div className="input-group">
        {leftButtonText || leftIcon || leftImg ? (
          <button className="btn input-group-text" type="button">
            {leftButtonText ? leftButtonText : null}
            {leftIcon ? <SearchIcon /> : null}
            {leftImg ? <img src={leftImg} alt="" /> : null}
          </button>
        ) : null}
        <input
          type="text"
          className="form-control"
          placeholder="Username"
          aria-label="Username"
          aria-describedby="basic-addon1"
          {...otherProps}
        />
        {rightButtonText || rightIcon || rightImg ? (
          <button className="btn input-group-text" type="button">
            {rightButtonText ? rightButtonText : null}
            {rightIcon ? <SearchIcon /> : null}
            {rightImg ? <img src={rightImg} alt="" /> : null}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default CustomInnputGroup;
