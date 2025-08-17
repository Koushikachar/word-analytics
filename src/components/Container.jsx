import React, { useState } from "react";
import Textarea from "./Textarea";
import Stats from "./Stats";

export default function Container() {
  const [text, setText] = useState("");

  const stat = {
    numberOfCharacter: text.length,
    numberOfWords: text.split(/\s/).filter((word) => word !== "").length,
    InstagramCharactersLeft: 280 - text.length,
    FacebookCharacterLeft: 2200 - text.length,
  };
  return (
    <main className="container">
      <Textarea text={text} setText={setText} />
      <Stats stat={stat} />
    </main>
  );
}
