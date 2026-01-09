"use client";
import { useState } from "react";
const tabs = [
  {
    id: 1,
    title: "Full Stack Web Developer",
    type: "TOMMY",
    ognoo: "December 2015 - Present",
    temdeg: "»",
    text1:
      "Tote bag sartorial mlkshk air plant vinyl banjo lumbersexual poke leggings offal cold-pressed brunch neutra. Hammock photo booth live-edge disrupt.",
    text2:
      "Post-ironic selvage chambray sartorial freegan meditation. Chambray chartreuse kombucha meditation, man bun four dollar toast street art cloud bread live-edge heirloom.",
    text3:
      "Butcher drinking vinegar franzen authentic messenger bag copper mug food truck taxidermy. Mumblecore lomo echo park readymade iPhone migas single-origin coffee franzen cloud bread tilde vegan flexitarian.",
  },
  {
    id: 2,
    title: "Front-End Engineer",
    type: "BIGDROP",
    ognoo: "May 2015 - December 2015",
    temdeg: "»",
    text1:
      "Hashtag drinking vinegar scenester mumblecore snackwave four dollar toast, lumbersexual XOXO. Cardigan church-key pabst, biodiesel vexillologist viral squid.",
    text2:
      "Franzen af pitchfork, mumblecore try-hard kogi XOXO roof party la croix cardigan neutra retro tattooed copper mug. Meditation lomo biodiesel scenester",
    text3:
      " Fam VHS enamel pin try-hard echo park raw denim unicorn fanny pack vape authentic. Helvetica fixie church-key, small batch jianbing messenger bag scenester +1",
    text4:
      "Fam VHS enamel pin try-hard echo park raw denim unicorn fanny pack vape authentic. Helvetica fixie church-key, small batch jianbing messenger bag scenester +1",
  },
  {
    id: 3,
    title: "Engineering Intern",
    type: "CUKER",
    ognoo: "May 2014 - September 2015",
    temdeg: "»",
    text1:
      "I'm baby woke mumblecore stumptown enamel pin. Snackwave prism pork belly, blog vape four loko sriracha messenger bag jean shorts DIY bushwick VHS. Banjo post-ironic hella af, palo santo craft beer gluten-free.",
    text2:
      "YOLO drinking vinegar chambray pok pok selfies quinoa kinfolk pitchfork street art la croix unicorn DIY. Woke offal jianbing venmo tote bag, palo santo subway tile slow-carb post-ironic pug ugh taxidermy squid.",
    text3:
      "Pour-over glossier chambray umami 3 wolf moon. Iceland kale chips asymmetrical craft beer actually forage, biodiesel tattooed fingerstache. Pork belly lomo man braid, portland pitchfork locavore man bun prism.",
  },
];
export default function Home() {
  return (
    <div>
      <TabsList />
    </div>
  );
}
const TabsList = () => {
  const [tabsList, setTabsList] = useState(
    tabs.filter((item) => item.type === "TOMMY")
  );
  const [activeBtn, setActiveBtn] = useState("TOMMY");
  const showTommy = () => {
    const tommy = tabs.filter((item) => item.type === "TOMMY");
    setTabsList(tommy);
    setActiveBtn("TOMMY");
  };
  const showBigdrop = () => {
    const bigdrop = tabs.filter((item) => item.type === "BIGDROP");
    setTabsList(bigdrop);
    setActiveBtn("BIGDROP");
  };
  const showCuker = () => {
    const cuker = tabs.filter((item) => item.type === "CUKER");
    setTabsList(cuker);
    setActiveBtn("CUKER");
  };
  return (
    <div className="bg-[#f9fafc] h-screen flex flex-col md:flex-row md:items-center md:justify-center">
      <div className="flex gap-6 justify-center py-20 items-center">
        <div className="flex md:flex-col md:items-start md:ml-25 gap-6 md:gap-7">
          <button
            onClick={showTommy}
            className={`text-xl hover:text-[#34bfaf] ${
              activeBtn === "TOMMY"
                ? "text-[#34bfaf] md:ml-6 md:border-l-4 md:border-[#15b8a5] md:pl-8"
                : ""
            }`}
          >
            TOMMY
          </button>
          <button
            onClick={showBigdrop}
            className={`text-xl hover:text-[#34bfaf] ${
              activeBtn === "BIGDROP"
                ? "text-[#34bfaf] md:ml-6 md:border-l-4 md:border-[#15b8a5] md:pl-8"
                : ""
            }`}
          >
            BIGDROP
          </button>
          <button
            onClick={showCuker}
            className={`text-xl hover:text-[#34bfaf] ${
              activeBtn === "CUKER"
                ? "text-[#34bfaf] md:ml-6 md:border-l-4 md:border-[#15b8a5] md:pl-8"
                : ""
            }`}
          >
            CUKER
          </button>
        </div>
      </div>

      <div>
        {tabsList.map(
          ({ id, title, type, ognoo, temdeg, text1, text2, text3, text4 }) => {
            return (
              <TabsListItem
                key={id}
                id={id}
                title={title}
                type={type}
                ognoo={ognoo}
                temdeg={temdeg}
                text1={text1}
                text2={text2}
                text3={text3}
                text4={text4}
              />
            );
          }
        )}
      </div>
    </div>
  );
};
const TabsListItem = ({
  id,
  title,
  type,
  ognoo,
  temdeg,
  text1,
  text2,
  text3,
  text4,
}) => {
  return (
    <div>
      <div className="ml-25">
        <h1 className="text-3xl">{title}</h1>
        <p className="text-2xl bg-[#cad5e0] w-fit rounded-sm my-4 text-[#3a485c] ">
          {type}
        </p>
        <p className="text-[#69798e] text-lg mb-6">{ognoo}</p>
        <div className="flex gap-7 p-2">
          <p className="text-[#29bdac] text-xl">{temdeg}</p>
          <p className="text-[#3f4c5f] text-lg">{text1}</p>
        </div>
        <div className="flex gap-7 p-2">
          <p className="text-[#29bdac] text-xl">{temdeg}</p>
          <p className="text-[#3f4c5f] text-lg">{text2}</p>
        </div>
        <div className="flex gap-7 p-2">
          <p className="text-[#29bdac] text-xl">{temdeg}</p>
          <p className="text-[#3f4c5f] text-lg">{text3}</p>
        </div>
        {text4 && (
          <div className="flex gap-7 p-2">
            <p className="text-[#29bdac] text-xl">{temdeg}</p>
            <p className="text-[#3f4c5f] text-lg">{text4}</p>
          </div>
        )}
      </div>
    </div>
  );
};
