import { personIcon } from "./constant.js";
import { formateDate, setStatus, getNoteIcon } from "./helpers.js";
import uiElement from "./ui.js";

// Global Degiskenler
let clickedCoords;
let notes = JSON.parse(localStorage.getItem("notes")) || [];
let layer;
let map;
// ! Kullanicidan konum bilgisi isteyen ve eger konum paylasirsa kullanici konumuna göre haritayi baslat, eger izin vermezse varsayilan konuma göre haritayi baslat
window.navigator.geolocation.getCurrentPosition(
  (e) => {
    loadMap([e.coords.latitude, e.coords.longitude]);
  },
  (e) => {
    loadMap([39.924771, 32.837034]);
  },
);

// ! Leaflet haritasi kurulumunu yapan fonksiyon
function loadMap(currentPosition) {
  // Haritanin kapsam kurulumu
  map = L.map("map", { zoomControl: false }).setView(currentPosition, 10);

  // Haritayi arayüze ekleme
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  // Haritadaki zoom control aracini konumla
  L.control.zoom({ position: "bottomright" }).addTo(map);

  // Kullanicinin baslangic konumuna bir marker ekle
  L.marker(currentPosition, { icon: personIcon }).addTo(map);

  // Harita üzerine marker´larin eklenecegi bir layer ekle
  layer = L.layerGroup().addTo(map);

  // Harita üzerindeki tiklanma olaylarini izle
  map.on("click", onMapClick);

  // Notlari render et
  renderNotes(notes);

  // Notlar icin birer marker render et
  renderMarker(notes);
}

// ! Harita üzerindeki tiklanma olaylarini izleyecek fonksiyon
function onMapClick(e) {
  // Tiklanilan noktanin kordinatlarina eris
  clickedCoords = [e.latlng.lat, e.latlng.lng];

  // Aside kismini ekleme moduna gecir
  uiElement.aside.classList.add("add");

  // aside icerisindeki title´nin icerigini güncelle
  uiElement.asideTitle.textContent = "Yeni Not";
}

// ! Cancel Btn´e tiklaninca aside kismini ekleme modundan cikar
uiElement.cancelBtn.addEventListener("click", (e) => {
  // Aside kismini ekleme modundan cikarmak icin add class´ini kaldir
  uiElement.aside.classList.remove("add");
  // Sayfa yenilemesini engelle
  e.preventDefault();
  // aside icerisindeki title´nin icerigini eski haline getir
  uiElement.asideTitle.textContent = "Notlar";
});

// ! Formun gönderilmesini izle
uiElement.form.addEventListener("submit", (e) => {
  // Sayfa yenilemesini engelle
  e.preventDefault();

  // Input ve select kismindaki degerlere eris

  const title = e.target[0].value;
  const date = e.target[1].value;
  const status = e.target[2].value;

  // Eger form doldurulmadiysa kullaniciya uyari ver
  if (!title || !date || !status) {
    alert("Lütfen formu eksiksiz sekilde doldurunuz!");

    return;
  }

  // Bir Not objesi olustur
  const noteObject = {
    id: new Date().getTime(),
    title,
    date,
    status,
    coords: clickedCoords,
  };

  // Elde edilen note elemanini locale kaydet.
  notes.push(noteObject);

  // localStorage´i güncelle

  localStorage.setItem("notes", JSON.stringify(notes));

  // Form´u resetle
  uiElement.form.reset();

  // aside icerisindeki title´nin icerigini güncelle
  uiElement.asideTitle.textContent = "Notlar";

  // Aside kismini eski haline
  uiElement.aside.classList.remove("add");

  // Notlari render et
  renderNotes(notes);

  // Marker´lari render et
  renderMarker(notes);
});

// ! Note elemani renderlayan fonksiyon
function renderNotes(notes) {
  // notes dizisindeki her elemani dönerek bir html olustur
  const notesHtml = notes
    .map(
      (note) => `       <li>
          <div>
            <h3>${note.title}</h3>
            <p>${formateDate(note.date)}</p>
            <p class="status">${setStatus(note.status)}</p>
          </div>
          <div class="icons">
            <i data-id='${note.id}' id="fly-btn"><i class="bi bi-airplane-fill"></i></i>
            <i data-id='${note.id}' id="delete-btn"><i class="bi bi-trash"></i></i>
          </div>
        </li>`,
    )
    .join("");

  // Olusturulan note elemanlarini aside kismina aktar
  uiElement.noteList.innerHTML = notesHtml;

  // * delete-btn´lere eris
  document.querySelectorAll("#delete-btn").forEach((icon) => {
    // Note´a ait id degerine eris
    const id = +icon.dataset.id;

    // sil butonuna bir olay izleyicisi ekle
    icon.addEventListener("click", () => {
      deleteNote(id);
    });
  });

  // * edit-btn´lere eris
  document.querySelectorAll("#fly-btn").forEach((btn) => {
    // Fly btn lerin id´sine eris
    const noteId = +btn.dataset.id;

    // Fly btn´e bir olay izleyicisi ekle
    btn.addEventListener("click", () => {
      flyToNote(noteId);
    });
  });
}

// ! Mevcut notlar icin marker renderlayan fonksiyon
function renderMarker(notes) {
  // Harita üzerindeki her eleman icin bir marker render et
  layer.clearLayers();

  // Note dizisindeki her eleman icin bir marker render et
  notes.map((note) => {
    // Renderlanacak icon´a karar ver
    const noteIcon = getNoteIcon(note.status);

    // Marker render et
    L.marker(note.coords, { icon: noteIcon }).addTo(layer);
  });
}

// ! Note silecek fonksiyon

function deleteNote(id) {
  // Kullanicidan bir onay al
  const response = confirm("Not silme işlemini onaylıyor musunuz ?");

  // Eger onay verdiyse note sil
  if (response) {
    // Id´si bilinen notu notes dizisinden kaldir
    notes = notes.filter((note) => note.id != id);

    // localStorage´i güncelle
    localStorage.setItem("notes", JSON.stringify(notes));

    // Notlari render et
    renderNotes(notes);

    // marker´lari render et
    renderMarker(notes);
  }
}

// ! Note´a ucus yapacak fonksiyon
function flyToNote(id) {
  // Id´si bilinen elemanin bilgilerine eris
  const foundedNote = notes.find((note) => note.id == id);

  //  Bulunan note´a uc
  map.flyTo(foundedNote.coords, 15);
}

// ! Hide Modunu aktif edecek fonksiyon

uiElement.asideArrow.addEventListener("click", () => {
  uiElement.aside.classList.toggle("hide");
});
