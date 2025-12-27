"use client";

import Image from "next/image";

const ExploreBtn = () => {
	return (
		<button
			onClick={() => console.log("CLICKED!")}
			id="explore-btn"
			type="button"
			className="mt-7 mx-auto"
		>
			<a href="#events">
				Explore Events
				<Image
					src="/icons/arrow-down.svg"
					alt="Arrow Down"
					width={24}
					height={24}
				/>
			</a>
		</button>
	);
};

export default ExploreBtn;
