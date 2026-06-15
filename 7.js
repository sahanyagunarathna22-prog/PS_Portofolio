const tips = document.getElementById("tips");

function showDo(){

tips.innerHTML = `

<h3>✅ What We Should Do</h3>

<ul>

<li>Arrive on time</li>

<li>Napkin on lap</li>

<li>Keep good posture</li>

<li>Use utensils correctly</li>

<li>Respect others</li>

<li>Participate in conversations</li>


</ul>

`;

}

function showDont(){

tips.innerHTML = `

<h3>❌ What We Shouldn't Do</h3>

<ul>

<li>Use phones at the table</li>

<li>Talk with food in mouth</li>

<li>Reach across people</li>

<li>Make loud noises</li>

<li>Leave a mess</li>

<li>Ignore other diners</li>

</ul>

`;

}

showDo();

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

});

document.querySelectorAll(".reveal").forEach(section => {

observer.observe(section);

});