import Banner from "../components/Banner";
import Layout from "../Layout/Layout";

type featuredDestinationListType = {
  id: string;
  imageURL: string;
  text: string;
}[];

const featuredDestinationList: featuredDestinationListType = [
  { id: "1", imageURL: "src\\assets\\croatia.avif", text: "Croatia" },
  { id: "2", imageURL: "src\\assets\\poland.avif", text: "Poland" },
  { id: "3", imageURL: "src\\assets\\romania.jpg", text: "Romania" },
];
const Home = () => {
  return (
    <>
      <Layout>
        <Banner
          imgSrc="src\assets\home_bg.avif"
          text="where will you fly next?"
        />
        <main className="md:px-5 px-1 bg-linear-45 from-secondary to-transparent mt-80 md:mt-1">
          <h1 className="heading">
            Featured Destinations
          </h1>
          <section className="flex gap-1.5">
            {featuredDestinationList.map((destination) => {
              return (
                <div
                  key={destination.id}
                  className="relative overflow-hidden"
                >
                  <img
                    src={destination.imageURL}
                    alt={destination.text}
                    className="transition-transform hover:scale-125"
                  />
                  <p className="absolute bottom-0 w-full text-white bg-backdrop py-1 md:text-2xl text-sm">
                    {destination.text}
                  </p>
                </div>
              );
            })}
          </section>
        </main>
      </Layout>
    </>
  );
};

export default Home;
