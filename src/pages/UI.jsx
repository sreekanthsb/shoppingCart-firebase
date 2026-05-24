import React from "react";
import CustomInnputGroup from "../components/Form/CustomInnputGroup";
import SearchIcon from "../components/Icons/SearchIcon";
import eyeIcon from "/src/assets/eye-icon.svg";


function UI() {
  return (
    <div>
      UI
      <CustomInnputGroup
        leftButtonText="sree"
        labelName={"Search Products..."}
        leftIcon={<SearchIcon />}
        leftImg={eyeIcon}
        rightButtonText={"Search"}
        rightIcon={<SearchIcon />}
        rightImg={eyeIcon}
        className="mb-0"
      />
    </div>
  );
}

export default UI;
