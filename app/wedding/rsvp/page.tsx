"use client";

import { useState } from "react";
import Footer from "../components/footer";
import Header from "../components/header";
import { NumberInput, TextInput, Radio, Group, Button } from "@mantine/core";

export default function RSVP() {
  const [numRSVP, setNumRSVP] = useState(1);
  const [names, setNames] = useState([""]);
  const [attendanceType, setAttendanceType] = useState("inPerson");

  const renderNameInputs = () => {
    return names.map((name, i) => (
      <div key={`name-input-${i}`} className="mt-4">
        <TextInput
          key={i}
          label={`First & Last ${i + 1}`}
          value={name}
          onChange={(e) => {
            const newNames = [...names];
            newNames[i] = e.target.value;
            setNames(newNames);
          }}
          withAsterisk
        />
      </div>
    ));
  };

  const onClickSubmit = () => {
    // Previously handled form submission, but the form is now disabled since the wedding has already occurred.
  };

  return (
    <div className="flex items-center flex-col mt-10 md: mt-20 pb-5">
      <div className=" w-4/5 md:w-3/5 mx-auto max-w-5xl bg-white min-h-72 shadow-content wedding-border rounded-md">
        <div className="wedding-border h-8 w-full"></div>
        <div className="mt-6">
          <Header />
        </div>
        <div className="mt-10 px-10">
          <p>
            We were successfully married on 4/24/21, hooray! The form below has
            been disabled.
          </p>
          <br />
          <br />
          <div>
            <p className="mb-4">The deadline to RSVP is 3/23/21.</p>
            <NumberInput
              label="How many will you be RSVPing for?"
              allowNegative={false}
              min={1}
              max={10}
              value={numRSVP}
              onChange={(value) => {
                const newValue =
                  typeof value === "number" ? value : parseInt(value) || 1;
                setNumRSVP(newValue);

                let newNames = [...names];

                if (newNames.length < newValue) {
                  newNames = newNames.concat(
                    Array(newValue - newNames.length).fill(""),
                  );
                } else {
                  newNames = newNames.slice(0, newValue);
                }

                setNames(newNames);
              }}
              withAsterisk
            />
            {renderNameInputs()}
            <Radio.Group
              name="attendanceType"
              label="Will Celebrate:"
              className="mt-4"
              value={attendanceType}
              onChange={setAttendanceType}
              withAsterisk
            >
              <Group mt="xs">
                <Radio value="inPerson" label="In Person" color="#f29898" />
                <Radio value="inSpirit" label="In Spirit" color="#f29898" />
              </Group>
            </Radio.Group>
            <Button className="mt-6 transition-colors" onClick={onClickSubmit}>
              Submit
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
