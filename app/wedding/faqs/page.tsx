"use client";

import Footer from "../components/footer";
import Header from "../components/header";
import { Accordion, List, ListItem } from "@mantine/core";
import {
  IconClockHour5,
  IconLocationPin,
  IconBuildingSkyscraper,
  IconCalendarBolt,
  IconMail,
  IconSailboat,
  IconCarOff,
  IconFaceMask,
  IconToolsKitchen2,
} from "@tabler/icons-react";
import Link from "next/link";

const data = [
  {
    value: "What time is the event?",
    icon: <IconClockHour5 />,
    description: "The ceremony officially begins at 6:00 PM.",
  },
  {
    value: "Where is the venue?",
    icon: <IconLocationPin />,
    description: (
      <span>
        You can find more info{" "}
        <Link
          className="hover:text-wedding-hover underline transition-colors"
          href="/wedding/venue"
        >
          here
        </Link>
        . The venue is Paradise Cove,{" "}
        <a
          className="hover:text-wedding-hover underline transition-colors"
          href="https://www.google.com/maps/place/Paradise+Cove+at+Buena+Vista+Watersports/@28.3727689,-81.5010483,17z/data=!3m1!4b1!4m5!3m4!1s0x88dd8039d9025ee3:0x6d9e04b31a48c5e3!8m2!3d28.3727689!4d-81.4988596"
          target="_blank"
          rel="noopener noreferrer"
        >
          13245 Lake Bryan Dr, Orlando, FL 32821
        </a>
        .
      </span>
    ),
  },
  {
    value: "Where is the hotel?",
    icon: <IconBuildingSkyscraper />,
    description: (
      <span>
        You can find more info{" "}
        <Link
          className="hover:text-wedding-hover underline transition-colors"
          href="/wedding/hotel"
        >
          here
        </Link>
        . The hotel is{" "}
        <a
          className="hover:text-wedding-hover underline transition-colors"
          href="https://www.google.com/search?q=grand%20beach%20resort%20hotel%20orlando&oq=grand+beach+resort+hotel+orlando&aqs=chrome..69i57j46i175i199j0i22i30j69i60l3.1988j1j1&sourceid=chrome&ie=UTF-8&tbs=lf:1,lf_ui:4&tbm=lcl&sxsrf=ALeKk00bRxQ5pzatHhfd7f2vYUlrg6bxMA:1611014353175&rflfq=1&num=10&rldimm=8688434820701940210&lqi=CiBncmFuZCBiZWFjaCByZXNvcnQgaG90ZWwgb3JsYW5kbyIDiAEBSO2loLGYqoCACFpOChhncmFuZCBiZWFjaCByZXNvcnQgaG90ZWwQABABEAIQAxgAGAEYAhgDGAQiIGdyYW5kIGJlYWNoIHJlc29ydCBob3RlbCBvcmxhbmRvmgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVU5uZUUxdE16bG5SUkFC&ved=2ahUKEwicz_6R2KbuAhUUCc0KHd57AfIQvS4wAXoECAEQGA&rlst=f#rlfi=hd:;si:8688434820701940210,l,CiBncmFuZCBiZWFjaCByZXNvcnQgaG90ZWwgb3JsYW5kbyIDiAEBSO2loLGYqoCACFpOChhncmFuZCBiZWFjaCByZXNvcnQgaG90ZWwQABABEAIQAxgAGAEYAhgDGAQiIGdyYW5kIGJlYWNoIHJlc29ydCBob3RlbCBvcmxhbmRvmgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVU5uZUUxdE16bG5SUkFC;mv:[[28.5705372,-81.31860879999999],[28.350640100000003,-81.50652579999999]];tbs:lrf:!1m4!1u16!2m2!16m1!1e1!1m4!1u16!2m2!16m1!1e2!2m1!1e16!3sIAE,lf:1,lf_ui:4"
          target="_blank"
          rel="noopener noreferrer"
        >
          Grand Beach Diamond Resort, 8317 Lake Bryan Beach Blvd, Orlando, FL
          32821
        </a>
      </span>
    ),
  },
  {
    value: "What is the schedule of events?",
    icon: <IconCalendarBolt />,
    description: (
      <span>
        So glad you asked! You can find that information{" "}
        <Link
          href="/wedding/schedule"
          className="hover:text-wedding-hover underline transition-colors"
        >
          here
        </Link>
        .
      </span>
    ),
  },
  {
    value: "Alright, I'm sold. How do I RSVP?",
    icon: <IconMail />,
    description: (
      <span>
        We appreciate you! Whether you want to come physically or spiritually,
        you can RSVP{" "}
        <Link
          href="/wedding/rsvp"
          className="hover:text-wedding-hover underline transition-colors"
        >
          here
        </Link>
        .
      </span>
    ),
  },
  {
    value:
      "I'm staying at the hotel across the lake! How will I ever get to the venue?!",
    icon: <IconSailboat />,
    description:
      "We've stumbled across an old pontoon boat that will shuttle you between the venue and the hotel. Because Nicole is concerned you may think I'm joking, I'm not. There really is a boat shuttle across the lake.",
  },
  {
    value:
      "I'm not staying at the hotel across the lake, how will I get to the venue and back?",
    icon: <IconCarOff />,
    description:
      "Unfortunately, you'll be left to your own devices. We've scoured for transportation, but the local junkyards are empty and we can't be bothered. I suggest Uber/Lyft?",
  },
  {
    value: "What is being done because of the ongoing pandemic?",
    icon: <IconFaceMask />,
    description:
      "We really would love that everyone is comfortable while attending our wedding, therefore, masks are heavily encouraged. If you've forgotten or lost yours, take the train to our sanitation station and we can provide one for you! The venue is outdoors, in open air, and will be able to celebrate in a socially distanced manner.",
  },
  {
    value: "What's on the Menu?",
    icon: <IconToolsKitchen2 />,
    description: "Food",
    description2: (
      <div className="mt-6">
        <p className="mt-2 font-bold">Appetizers:</p>
        <List>
          <ListItem>Crab Cakes</ListItem>
          <ListItem>Caprese Skewers (Vegetarian)</ListItem>
        </List>
        <p className="mt-2 font-bold">Main Courses:</p>
        <List>
          <ListItem>Crab Stuffed Tilapia</ListItem>
          <ListItem>Linguine Aglio Olio (Vegetarian)</ListItem>
        </List>
        <p className="mt-2 font-bold">Sides:</p>
        <List>
          <ListItem>Macaroni and Cheese (Vegetarian)</ListItem>
          <ListItem>Mushroom, Parm and Herb Risotto (Vegetarian)</ListItem>
          <ListItem>Sweet Plantains (Vegetarian)</ListItem>
          <ListItem>Strawberry Walnut Salad (Vegetarian)</ListItem>
        </List>
        <p className="mt-2 font-bold">Dessert:</p>
        <List>
          <ListItem>Qu'ils mangent de la brioche</ListItem>
        </List>
        <p className="mt-4">
          <span className="font-bold">Drinks:</span> An open bar will be
          available for those legally of age. Choose wisely as this event will
          be heavily documented and photographed!
        </p>
      </div>
    ),
  },
];

const items = data.map((item, i) => (
  <Accordion.Item key={`accordion-item-${i}`} value={item.value}>
    <Accordion.Control icon={item.icon}>
      <span className="font-bold pr-2">Q:</span>
      {item.value}
    </Accordion.Control>
    <Accordion.Panel>
      <span className="font-bold pr-2">A:</span>
      {item.description}
      {item.description2}
    </Accordion.Panel>
  </Accordion.Item>
));

export default function FAQs() {
  return (
    <div className="flex items-center flex-col mt-10 md: mt-20 pb-5">
      <div className=" w-4/5 md:w-3/5 mx-auto max-w-5xl bg-white min-h-72 shadow-content wedding-border rounded-md">
        <div className="wedding-border h-8 w-full"></div>
        <div className="mt-6">
          <Header />
        </div>
        <div className="mt-10 px-10">
          <Accordion defaultValue="1">{items}</Accordion>
        </div>
        <Footer />
      </div>
    </div>
  );
}
