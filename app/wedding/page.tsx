import HomeCarousel from "./components/homeCarousel";
import Footer from "./components/footer";
import Header from "./components/header";

export default function Home() {
  return (
    <div className="flex items-center flex-col mt-10 md: mt-20 pb-5">
      <div className=" w-4/5 md:w-3/5 mx-auto max-w-5xl bg-white min-h-72 shadow-content wedding-border rounded-md">
        <div className="wedding-border h-8 w-full"></div>
        <div className="mt-6">
          <Header />
          <h4 className="text-xl uppercase mt-6 flex justify-center">
            #merrymarriedmurphys
          </h4>
          <h4 className="text-xl uppercase mt-6 flex justify-center">
            April 24, 2021
          </h4>
          <h4 className="text-xl uppercase flex justify-center">Orlando, FL</h4>
        </div>
        <div className="grid lg:grid-cols-2 mt-10 ">
          <div className="justify-self-center pl-10 lg:pr-10">
            <HomeCarousel />
          </div>
          <div className="justify-self-center pr-10">
            Shortly after high school graduation, Nicole and Dennis met at a
            local pizza parlor in their hometown. They hit if off working
            together flipping pizzas and have been together ever since then!
            <br />
            <br />
            It's been a wild 9 years; graduating college, adding two fur babies
            to the family, moving into their home in Clawson, and surviving
            their first pandemic (hopefully only) together!
            <br />
            <br />
            In 2019 while vacationing in Germany, with a brief stop in Austria,
            Dennis proposed to Nicole. They plan to marry in the sunshine state,
            April 24, 2021.
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
