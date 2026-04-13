class User {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName;
    this.lastName = _lastName;
    this.age = _age;
    this.location = _location;
  }

  compareAge = (otherUser) => {
    if (this.age > otherUser.age) {
      return `L'utente ${this.firstName} ${this.lastName} è più anziano dell'utente ${otherUser.firstName} ${otherUser.lastName}.`;
    } else if (this.age < otherUser.age) {
      return `L'utente ${this.firstName} ${this.lastName} è più giovane dell'utente ${otherUser.firstName} ${otherUser.lastName}.`;
    } else {
      return `L'utente ${this.firstName} ${this.lastName} e l'utente ${otherUser.firstName} ${otherUser.lastName} hanno la stessa età.`;
    }
  };
}

const u1 = new User("Andrea", "Saderi", 29, "Gorgonzola");
const u2 = new User("Franco", "Saderi", 60, "Lissone");

console.log(u1.compareAge(u2));

const petForm = document.getElementById("pet-form");
const petName = document.getElementById("pet-name");
const ownerName = document.getElementById("owner-name");
const petSpecies = document.getElementById("pet-species");
const petBreed = document.getElementById("pet-breed");
const cardsDisplay = document.getElementById("cards-display");
const message = document.getElementById("message");

let currId = 0;
let pets = [];

class Pet {
  constructor(_petName, _ownerName, _petSpecies, _petBreed) {
    this.name = _petName;
    this.ownerName = _ownerName;
    this.species = _petSpecies;
    this.breed = _petBreed;
  }

  selected = false;
  id = currId;

  compareOwner = (petNum) => {
    otherPet = pets[petNum - 1];
    this.ownerName === otherPet.ownerName ? true : false;
  };
}

petForm.addEventListener("submit", (e) => {
  e.preventDefault();

  currId++;

  const newPet = new Pet(
    petName.value,
    ownerName.value,
    petSpecies.value,
    petBreed.value,
  );

  pets.push(newPet);

  cardsDisplay.innerHTML += `
  <div class="card">
    <div class="card-body col">
    <h5 class="card-title">${newPet.id} - ${newPet.name}</h5>
    <h6 class="card-subtitle mb-2 text-body-secondary">${newPet.ownerName}</h6>
    <p class="card-text">${newPet.species} - ${newPet.breed}</p>
    <button onclick="selectAndCompare(event, ${newPet.id - 1})" class="selectBtn btn btn-info">Compare Owner</button>
    </div>
  </div>`;

  console.log(pets);

  petForm.reset();
});

const selectAndCompare = (e, index) => {
  e.target.setAttribute("disabled", "true");
  pets[index].selected = true;
  const filtered = pets.filter((el) => el.selected === true);
  if (filtered.length < 2) {
    message.innerHTML = `Select another Pet`;
    return;
  }
  const selectButtons = document.querySelectorAll(".selectBtn");
  if (filtered.every((pet) => pet.ownerName === pets[index].ownerName)) {
    message.innerText = `${filtered[0].name} and ${filtered[1].name} have got the same owner`;
  } else {
    message.innerText = `${filtered[0].name} and ${filtered[1].name} do NOT have the same owner`;
  }
  selectButtons.forEach((btn) => btn.removeAttribute("disabled"));
  pets.forEach((pet) => (pet.selected = false));
};
