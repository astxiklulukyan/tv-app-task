import { useEffect, useState } from "react";

import { formatDuration } from "../../helpers";

const FeaturedVideo = ({ data }) => {
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    setPlayVideo(false);

    const timer = setTimeout(() => setPlayVideo(true), 2000);
    return () => clearTimeout(timer);
  }, [data.Id]);

  return (
    <section className="relative w-full h-[calc(100%-296px)] flex items-center">
      <div className="gradient-overlay z-10" />
      {data.VideoUrl && playVideo ? (
        <video
          key={data.VideoUrl}
          src={data.VideoUrl}
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <img
          src={`/assets/images/${data.CoverImage}`}
          alt={data.Title}
          className="absolute w-full h-full object-cover left-0 top-0"
        />
      )}

      <div className="relative z-20">
        <p className="mt-4 uppercase  text-[var(--text-color-secondary)]">
          {data.Category}
        </p>
        {data.TitleImage ? (
          <img
            src={`/assets/images/${data.TitleImage}`}
            alt={data.Title}
            className="w-full h-full object-contain"
          />
        ) : (
          <h2 style={{ fontSize: "var(--font-size-92)" }}>{data.Title}</h2>
        )}
        <div className="flex gap-2.5 mt-8">
          <span>{data.ReleaseYear}</span>
          <span>{data.MpaRating}</span>
          <span>{formatDuration(data.Duration)}</span>
        </div>
        <p className="mt-8 max-w-[50%] leading-[1.4]">{data.Description}</p>
        <div className="flex  mt-14 gap-[18px]">
          <button className="btn-secondary"> ▶ Play</button>
          <button className="btn-primary">More Info</button>
        </div>
      </div>
    </section>
  );
};
export default FeaturedVideo;
