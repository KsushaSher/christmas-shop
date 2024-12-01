import { generateModal } from "./generateModal";

export const renderModal = (card) => {
  const modal = generateModal(card);
  const container = getModalContainer();
  container.append(modal);
};

const getModalContainer = () => document.querySelector(".modal_root");
