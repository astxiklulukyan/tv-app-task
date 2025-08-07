import Slider from "react-slick";

const settings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 8,
  slidesToScroll: 1,
  swipeToSlide: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 1280,
      settings: {
        slidesToShow: 6,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4,
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 2,
      },
    },
  ],
};

const TrendingCarousel = ({ movies, onSelect }) => {
  return (
    <div className="w-full relative z-50 -mx-4">
      <h2 className="-mt-[50px] mb-[15px] mx-4">Trending Now</h2>
      <Slider {...settings}>
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="px-4 cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out"
            onClick={() => onSelect(movie)}
          >
            <div className="h-[296px]">
              <img
                src={`/assets/images/${movie.CoverImage}`}
                alt={movie.Title}
                className="w-full h-full object-cover"
                onClick={() => onSelect(movie)}
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TrendingCarousel;
