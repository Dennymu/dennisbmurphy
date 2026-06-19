"use client";

import Footer from "../components/footer";
import Header from "../components/header";
import ScheduleImg from "../../../public/wedding/weddingschedule.jpg";
import Image from "next/image";
import { List, ListItem } from "@mantine/core";

export default function Schedule() {
  return (
    <div className="flex items-center flex-col mt-10 md: mt-20 pb-5">
      <div className=" w-4/5 md:w-3/5 mx-auto max-w-5xl bg-white min-h-72 shadow-content wedding-border rounded-md">
        <div className="wedding-border h-8 w-full"></div>
        <div className="mt-6">
          <Header />
        </div>
        <div className="mt-10 px-10">
          <div>
            <Image src={ScheduleImg} alt="Wedding Schedule" />
          </div>
          <p className="mt-10 font-bold">Friday, 4/23/21:</p>
          <List>
            <ListItem>1:00pm - Rehearsal @ Paradise Cove</ListItem>
            <ListItem>
              5:00pm - Happy hour reception @ Grand Beach Diamond Resort, by the
              Pool/Pavilion
            </ListItem>
          </List>
          <p className="mt-10 font-bold">Saturday, 4/24/21:</p>
          <List>
            <ListItem>
              12:00pm - Bride and bridesmaids arrive/start getting ready at the
              bridal suite @ Paradise Cove
            </ListItem>
            <ListItem>
              4:20pm - Groom and groomsmen arrive at Paradise Cove
            </ListItem>
            <ListItem>4:30pm - Photographer arrives for detail shots</ListItem>
            <ListItem>
              5:00pm - Bride and groom first look and personal vows
            </ListItem>
            <ListItem>5:15pm - Wedding party photos</ListItem>
            <ListItem>5:30pm - Guests begin to arrive</ListItem>
            <ListItem>
              5:40pm - First boat shuttle departs from Grand Beach Resort
            </ListItem>
            <ListItem>
              5:45pm - Groom and groomsmen get ready for entrance
            </ListItem>
            <ListItem>6:00pm - 6:20pm - Ceremony</ListItem>
            <ListItem>6:20pm - Cocktail hour begins</ListItem>
            <ListItem>
              6:20pm - Photos for bride, groom, and family begin
            </ListItem>
            <ListItem>
              7:20pm - Guests find reception seats/move to reception area
            </ListItem>
            <ListItem>7:25pm - First dance</ListItem>
            <ListItem>7:30pm - Toasts</ListItem>
            <ListItem>7:40pm - Buffet to open</ListItem>
            <ListItem>8:00pm - Sunset photos for bride and groom</ListItem>
            <ListItem>8:25pm - Cake cutting/smore station opens</ListItem>
            <ListItem>8:30pm - Dancing</ListItem>
            <ListItem>10:00pm - Shuttle back opens</ListItem>
            <ListItem>10:58pm - Last dance</ListItem>
            <ListItem>
              11:00pm - Boat exit - guests sent to see the bride and groom off
            </ListItem>
            <ListItem>12:00am - Last shuttle ride</ListItem>
          </List>
          <p className="mt-10 font-bold">Sunday, 4/25/21:</p>
          <List>
            <ListItem>
              Breakfast/Brunch - Time and location TBD. Be there or be square
            </ListItem>
          </List>
        </div>
        <Footer />
      </div>
    </div>
  );
}
