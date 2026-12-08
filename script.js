const title = document.querySelector(".title");
title.style.color = "steelblue";
title.style.textAlign = "center";
console.log(title);
title.textContent = "Profil de momar"
const avatar = document.querySelector(".avatar");
console.log(avatar);
avatar.src = "https://placecats.com/201/200";
avatar.alt = "Doom un chat roux";
const bio = document.querySelector(".bio");
bio.textContent = "Mon chat est le plus mignon"
const skills = document.querySelectorAll(".skills li");
skills.forEach((skill) => {
 skill.classList.add( "highlight"); 
})