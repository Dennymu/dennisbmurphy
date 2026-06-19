import Footer from "../components/footer";
import Header from "../components/header";
import VenueCarousel from "../components/venueCarousel";
import AmphicarImg from "../../../public/wedding/amphicar.jpg";
import Image from "next/image";

export default function Venue() {
  return (
    <div className="flex items-center flex-col mt-10 md: mt-20 pb-5">
      <div className=" w-4/5 md:w-3/5 mx-auto max-w-5xl bg-white min-h-72 shadow-content wedding-border rounded-md">
        <div className="wedding-border h-8 w-full"></div>
        <div className="mt-6">
          <Header />
        </div>
        <div className="mt-10 px-10">
          <VenueCarousel />
        </div>
        <div className="mt-10 px-10">
          <h3 className="text-2xl">The Venue</h3>
          <p className="flex flex-col-reverse md:block">
            <span className="flex justify-center md:float-right mt-6 md:mt-0">
              <Image
                src={AmphicarImg}
                alt="Amphicar"
                className="ml-2 rounded-md md:w-70"
              />
            </span>
            The wedding will take place at Paradise Cove in Orlando Florida. We
            know it's a lot to ask all of you to come worlds away to be with on
            us on our special day, please know that we completely understand if
            you aren't able to make it. If you do happen to be able to come or
            are on the fence, Disney World is super close and depending on the
            state of the world you could use it as an excuse for a vacation! ;)
            If that wasn't enough, have you heard of an Amphicar? Just a few
            minutes away you could take a ride in one!
          </p>
          <p className="mt-10">
            I'm glad you've decided to come after hearing about the Amphicar, I
            couldn't say no either. More about Paradise Cove:
          </p>
          <p className="mt-6">
            <span className="font-bold">Address:</span>{" "}
            <a
              href="https://www.google.com/maps/place/Paradise+Cove+at+Buena+Vista+Watersports/@28.3727689,-81.5010483,17z/data=!4m5!3m4!1s0x88dd8039d9025ee3:0x6d9e04b31a48c5e3!8m2!3d28.3727689!4d-81.4988596"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-wedding-hover underline transition-colors "
            >
              Address: 13245 Lake Bryan Dr, Orlando, FL 32821
            </a>
          </p>
          <p>
            <span className="font-bold">Shuttle:</span> A boat shuttle is
            available from Grand Beach Diamond Resort, if you're staying at
            another resort you'll need to make your own way. Uber and Lyft are
            plentiful in that area!
          </p>
          <p>
            <span className="font-bold">Misc:</span> Paradise Cove is also Buena
            Vista Watersports. You can rent jet skis or boats if you're
            interested!
            <br />
            <a
              href="https://www.bvwatersports.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-wedding-hover underline transition-colors "
            >
              https://www.bvwatersports.com/
            </a>
          </p>
        </div>
        <div className="mt-10 px-10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3510.5394982166795!2d-81.50104828492327!3d28.372768882520955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88dd8039d9025ee3%3A0x6d9e04b31a48c5e3!2sParadise%20Cove%20at%20Buena%20Vista%20Watersports!5e0!3m2!1sen!2sus!4v1611282399359!5m2!1sen!2sus"
            width="100%"
            height="400px"
            className="border-0"
            aria-hidden="false"
          />
        </div>
        <Footer />
      </div>
    </div>
  );
}
