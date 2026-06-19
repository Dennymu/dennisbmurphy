import { List, ListItem } from "@mantine/core";
import Footer from "../components/footer";
import Header from "../components/header";
import HotelCarousel from "../components/hotelCarousel";
import Image from "next/image";
import ExpediaLower from "../../../public/wedding/expedia_lower_price.jpg";
import ExpediaFinal from "../../../public/wedding/expedia_final_price.jpg";

export default function Hotel() {
  return (
    <div className="flex items-center flex-col mt-10 md: mt-20 pb-5">
      <div className=" w-4/5 md:w-3/5 mx-auto max-w-5xl bg-white min-h-72 shadow-content wedding-border rounded-md">
        <div className="wedding-border h-8 w-full"></div>
        <div className="mt-6">
          <Header />
        </div>
        <div className="mt-10 px-10">
          <HotelCarousel />
        </div>
        <div className="mt-10 px-10">
          <h3 className="text-2xl">Two ways to book and one important note:</h3>
          <p className="mt-6">
            <span className="font-bold">NOTE:</span> There is a cutoff date to
            book with our contract. The cutoff date is 3/23/21.
          </p>
          <List className="mt-6" type="ordered">
            <ListItem className="mt-6">
              Book Online:{" "}
              <a
                href="https://www.diamondresortsandhotels.com/?MKC=GARSENMUR"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-wedding-hover underline transition-colors "
              >
                Click here
              </a>
              <br />
              You'll have two options to choose from, Grand Beach Phase II or
              Grand Beach Orlando. These are their way of indicating the number
              of bedrooms:
              <br />
              <span className="font-bold">Grand Beach Phase II:</span> One and
              Two Bedroom Room
              <br />
              <span className="font-bold">Grand Beach Orlando:</span> Three
              Bedroom
            </ListItem>
            <ListItem>
              Reservation Department:{" "}
              <a
                href="tel:180043982929"
                className="hover:text-wedding-hover underline transition-colors"
              >
                1-800-438-2929
              </a>
              . Call to register and reference either the group name or block
              code:
              <br />
              <span className="font-bold">Block Code:</span> GARSENMUR
              <br />
              <span className="font-bold">Group Name:</span> Arsenault Murphy
              Wedding
            </ListItem>
          </List>
          <p className="mt-6">
            <span className="font-bold">Rates:</span>
            <br />
            One Bedroom: $109.00
            <br />
            Two Bedroom: $145.00
            <br />
            Three Bedroom: $179.00
          </p>
          <p className="mt-6">
            Reservations require a 2 night minimum, the night of the 23rd and
            24th. To book rooms before or after the block dates, you'll need to
            make your reservation for the dates inside the block, then email{" "}
            <a
              href="mailto:Crystal.Moxam@diamondresorts.com"
              className="hover:text-wedding-hover underline transition-colors"
            >
              Crystal.Moxam@diamondresorts.com
            </a>{" "}
            and ask for the additional nights to be added. You'll need to
            provide your reservation number, as well as your intended arrival
            and departure dates.
          </p>
          <p className="mt-6">
            Definitely check out other site likes Expedia.com and compare rates
            if you'd rather try and save some money. At a first glance Expedia
            will have the lower price, but fees are added before checkout that
            would bring the price up to the hotel charges (which I've negotiated
            down, but there might still be some taxes that jump it up a bit). In
            addition, booking through the hotel, they'll try to keep our rooms
            relatively close to each other. Book however you feel is best! :)
            I've included some images below of the surprise Expedia charges:
          </p>
          <div className="flex flex-wrap justify-evenly mt-6">
            <Image
              src={ExpediaLower}
              alt="Expedia Lower Price"
              width={330}
              height={300}
              className="p-4"
            />
            <Image
              src={ExpediaFinal}
              alt="Expedia Higher Price"
              width={330}
              height={300}
              className="p-4"
            />
          </div>
          <h3 className="mt-10 text-2xl">Group Concessions</h3>
          <List className="mt-6" type="unordered">
            <ListItem>
              Check-in is at <span className="font-bold">4pm</span> and
              check-out is at <span className="font-bold">10am</span>.
            </ListItem>
            <ListItem>
              It is strongly suggested that guests requiring an early check in
              should book the night prior, as check in starts at 4pm daily.
              Early check-ins are based upon availability and can only be
              confirmed by the resort’s front desk team directly.
            </ListItem>
            <ListItem>
              No deposit is required during the reservation booking process. The
              first night room charge plus tax will be collected 48 hours prior
              to arrival.
            </ListItem>
            <ListItem>
              Reservation modifications can be made, based upon availability,
              until 48 hours prior to arrival.
            </ListItem>
            <ListItem>
              Within 48 hours of arrival, reservations are considered final.
              Cancellations will receive a penalty of first night plus tax.
            </ListItem>
            <ListItem>
              No-show reservations will be charged first night's room plus tax
              to the individual.
            </ListItem>
            <ListItem>
              <span className="font-bold">Required at check in:</span> A minimum
              of one adult (21 years of age or older) a credit card and valid
              photo ID, per reservation. The credit card used for the one night
              payment must be presented at check in and the name on the credit
              card must match the ID.
            </ListItem>
            <ListItem>
              Any special request you may have will be noted to your reservation
              but cannot be guaranteed.
            </ListItem>
            <ListItem>
              Daily housekeeping is available at a nominal fee. Please contact
              the resort’s front desk by dialing “0” from your in-unit telephone
              for assistance.
            </ListItem>
            <ListItem>
              Resort common areas (pools, grills, sports courts, etc.), pool
              chairs, and tables cannot be reserved.
            </ListItem>
            <ListItem>
              Resort amenities (pools, fitness center, sport courts, etc.) are
              available to registered guests only. Non-registered guests will be
              unable to utilize resort amenities.
            </ListItem>
            <div className="mt-10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3510.88085641518!2d-81.5004002849234!3d28.362451482525184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88dd8016c5851d59%3A0x7893856fa612e9f2!2sGrand%20Beach%20By%20Diamond%20Resorts!5e0!3m2!1sen!2sus!4v1611285255859!5m2!1sen!2sus"
                width="100%"
                height="450"
                className="border-0"
                aria-hidden="false"
              ></iframe>
            </div>
          </List>
        </div>
        <Footer />
      </div>
    </div>
  );
}
