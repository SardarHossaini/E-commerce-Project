import Categories from "./Categories";

import SlideCard from "./SliderCard";

const Home = () => {
  return (
    <>
      <section className="home">
        <div className="">
          <SlideCard />
          <Categories />
        </div>
      </section>
    </>
  );
};

export default Home;
