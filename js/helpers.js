import {
  goToIcon,
  homeIcon,
  jobIcon,
  parkIcon,
  defaultIcon,
} from "./constant.js";

// ! Tarif formatlayan fonksiyon

const formateDate = (date) => {
  // Fonksiyona parametre olarak verilen parametreyi formatla

  const formatedDate = new Date(date).toLocaleDateString("tr", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Formatlanan date´i retun et
  return formatedDate;
};

// ! Status degerine göre karsilik veren fonksiyon
const setStatus = (status) => {
  switch (status) {
    case "goto":
      return "Ziyaret";
    case "park":
      return "Park";
    case "home":
      return "Ev";
    case "job":
      return "İş";

    default:
      return "Tanimsiz Durum";
  }
};

// ! Note´un status´üne göre rederlanacak icon´a karar verecek fonksiyon
const getNoteIcon = (status) => {
  switch (status) {
    case "goto":
      return goToIcon;
    case "park":
      return parkIcon;
    case "home":
      return homeIcon;
    case "job":
      return jobIcon;
    default:
      return defaultIcon;
  }
};

export { formateDate, setStatus, getNoteIcon };
