const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];
const cardContent = `<div class="card">
                    
                </div>`;
                
const teamMember = document.getElementById("team-container");

for (let index = 0; index < teamMembers.length; index++) {
  teamMember.append( generateCard(teamMembers[index]));
  
}

function generateCard( singleTeamMembre ) {

  const name = singleTeamMembre.name;
  const role = singleTeamMembre.role;
  const email = singleTeamMembre.email;
  const img = singleTeamMembre.img;

  const newCard = document.createElement("div");
  newCard.classList.add("card");
  newCard.innerHTML = `<img class="card-img" src="${img}" alt="${name}">
                    <div class="card-info">
                        <h3 class="text-white">${name}</h3>
                        <div class="text-white">${role}</div>
                        <a href="mailto:${email}">${email}</a>
                    </div>`
  return newCard;
};

const addCard = (cardToAdd, parentElement) => {
  parentElement.append(cardToAdd);
};

const addNewCard = (teamMember, parentElement) => {
  parentElement.append( generateCard(teamMember));
};

const userForm = document.getElementById("user-input-form");

userForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("userName").value;
  const role = document.getElementById("userRole").value;
  const email = document.getElementById("userEmail").value;
  const img = document.getElementById("userImg").value;
  const newMember = {
    name,
    role,
    email,
    img
  };
  userForm.reset();
  addNewCard(newMember, document.getElementById("team-container"));
})