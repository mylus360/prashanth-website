"use client";
import { useState } from "react";
import Link from "next/link";

const story = {
  en: {
    title: "My Biography",
    intro:
      "I’m Pulijala Prashanth Goud. I go by Prashanth. I live in Hyderabad, Telangana, and speak Telugu and English.",
    chapters: [
      [
        "2003–2015",
        "My school years",
        "I studied at Noble High School from 2003 to 2013. After completing my SSC, I went to TSRJC Sarvail in Nalgonda. I spent the next two years studying mathematics, physics and chemistry.",
      ],
      [
        "2015–2020",
        "Physical education and computer science",
        "In 2015, I took a different direction. I studied at the Government College of Physical Education in Hyderabad and completed my diploma in 2017. That year, I returned to mathematics and physics at New Aadarsha Degree College, this time alongside computer science. I completed my B.Sc. through Osmania University in 2020.",
      ],
      [
        "Work",
        "From the classroom to system administration",
        "Two subjects I studied also became part of my working life. I’ve taught mathematics and worked in physical education. My professional experience also includes system administration and real estate.",
      ],
      [
        "Interests",
        "The stock market comes first",
        "The stock market is my top priority. I’m also interested in finance, technology and programming. Education and personal development are part of what I like to explore, too.",
      ],
    ],
    link: "View my education",
  },
  te: {
    title: "నా ప్రయాణం",
    intro:
      "నా పేరు పులిజాల ప్రశాంత్ గౌడ్. నన్ను ప్రశాంత్ అని పిలుస్తారు. నేను తెలంగాణలోని హైదరాబాద్‌లో ఉంటాను. తెలుగు, ఇంగ్లీష్ మాట్లాడతాను.",
    chapters: [
      [
        "2003–2015",
        "నా స్కూల్ రోజులు",
        "2003 నుంచి 2013 వరకు నోబుల్ హైస్కూల్‌లో చదివాను. పదో తరగతి పూర్తయ్యాక నల్గొండలోని సర్వేల్‌ టీఎస్‌ఆర్‌జేసీలో చేరాను. అక్కడ రెండేళ్లు గణితం, భౌతిక శాస్త్రం, రసాయన శాస్త్రం ప్రధాన సబ్జెక్టులుగా ఇంటర్మీడియట్ చదివాను.",
      ],
      [
        "2015–2020",
        "వ్యాయామ విద్య నుంచి కంప్యూటర్ సైన్స్ వరకు",
        "ఇంటర్ తర్వాత హైదరాబాద్‌లోని ప్రభుత్వ వ్యాయామ విద్యా కళాశాలలో చేరాను. 2017లో డి.పి.ఎడ్. పూర్తి చేశాను. అదే సంవత్సరం న్యూ ఆదర్శ డిగ్రీ కాలేజీలో మళ్లీ గణితం, భౌతిక శాస్త్రం చదవడం మొదలుపెట్టాను. ఈసారి వాటితో పాటు కంప్యూటర్ సైన్స్ కూడా చదివాను. 2020లో ఉస్మానియా యూనివర్సిటీ పరిధిలో బి.ఎస్సీ. పూర్తి చేశాను.",
      ],
      [
        "వృత్తి",
        "నేను చదివినవి, నేను చేసిన పనులు",
        "చదువుకునే రోజుల్లో నేర్చుకున్న గణితం, వ్యాయామ విద్య రెండూ నా వృత్తి జీవితంలో భాగమయ్యాయి. గణితం బోధించాను. వ్యాయామ విద్యా రంగంలో పనిచేశాను. సిస్టమ్ అడ్మినిస్ట్రేషన్, రియల్ ఎస్టేట్ రంగాల్లోనూ నాకు అనుభవం ఉంది.",
      ],
      [
        "ఆసక్తులు",
        "స్టాక్ మార్కెట్‌కే నా తొలి ప్రాధాన్యం",
        "నా ఆసక్తుల్లో స్టాక్ మార్కెట్‌కే మొదటి స్థానం. ఫైనాన్స్, టెక్నాలజీ, ప్రోగ్రామింగ్ గురించి తెలుసుకోవడం కూడా నాకు ఇష్టం. విద్య, వ్యక్తిత్వ వికాసం మీద కూడా నాకు ఆసక్తి ఉంది.",
      ],
    ],
    link: "నా చదువు వివరాలు",
  },
};
export default function Biography() {
  const [lang, setLang] = useState<"en" | "te">("en");
  const copy = story[lang];
  return (
    <section className="wrap section memoir" lang={lang}>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="eyebrow" lang="en">
          Pulijala Prashanth Goud
        </div>
        <div role="group" aria-label="Language" lang="en" className="languages">
          <button
            type="button"
            aria-pressed={lang === "en"}
            onClick={() => setLang("en")}
          >
            English
          </button>
          <button
            type="button"
            lang="te"
            aria-pressed={lang === "te"}
            onClick={() => setLang("te")}
          >
            తెలుగు
          </button>
        </div>
      </div>
      <h1>
        {copy.title}
        <b>.</b>
      </h1>
      <p>{copy.intro}</p>
      {copy.chapters.map(([date, title, body]) => (
        <section key={date}>
          <span>{date}</span>
          <div>
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
        </section>
      ))}
      <Link href="/#education">{copy.link} →</Link>
    </section>
  );
}
