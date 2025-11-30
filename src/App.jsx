import "./styles/styles.scss";
import { useState } from "react";
import { CloseButton } from "./components/CloseButton";
import { MainUI } from "./components/MainUI";

export default function App() {
  const [isOpen, setIsOpen] = useState(true);
  const toggleOpen = () => setIsOpen((is) => !is);

  return (
    <>
      <CloseButton onClick={toggleOpen} />
      {isOpen && <MainUI />}
    </>
  );
}
