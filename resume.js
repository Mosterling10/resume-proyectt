let name = "Micaella Osterling";
console.log("Hello, my name is " + name);

let education = "Oral Roberts University – Computer Science Student";
let experience = "Tutoring, Club Member, Volunteer Work";

document.getElementById("name").textContent = name;
document.getElementById("education").textContent = "Education: " + education;
document.getElementById("experience").textContent = "Experience: " + experience;

let skills = ["HTML", "CSS", "JavaScript"]; // core three per the handout
let skillsList = document.createElement("ul");
for (let i = 0; i < skills.length; i++) {
  let li = document.createElement("li");
  li.textContent = skills[i];
  skillsList.appendChild(li);
}
const container = document.getElementById("skills-container");
(container ? container : document.body).appendChild(skillsList);

function showFunFact() {
  alert("Fun Fact: I love ice skating!");
}