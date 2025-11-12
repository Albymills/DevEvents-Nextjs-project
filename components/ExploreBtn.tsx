"use client";

import Image from "next/image";

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-7 mx-auto">
      <a href="#events">
        Explore
        <Image
          src="icons/arrow-down.svg"
          alt="down arrow"
          width={16}
          height={16}
        />
      </a>
    </button>
  );
};
export default ExploreBtn;
