const infoBox = document.getElementById("infoBox");

/* Default Content */

showValues();

/* Values */

function showValues(){

infoBox.innerHTML = `

<h3>⭐ Values</h3>

<ul>

<li><strong>Honesty</strong> - Being truthful in all situations.</li>

<li><strong>Integrity</strong> - Following strong moral principles.</li>

<li><strong>Respect</strong> - Treating others with dignity.</li>

<li><strong>Responsibility</strong> - Being accountable for actions.</li>

<li><strong>Compassion</strong> - Showing care and empathy.</li>

<li><strong>Excellence</strong> - Striving for high-quality performance.</li>

<li><strong>Fairness</strong> - Treating people equally.</li>

<li><strong>Courage</strong> - Standing up for what is right.</li>

</ul>

`;

}

/* Beliefs */

function showBeliefs(){

infoBox.innerHTML = `

<h3>💡 Beliefs</h3>

<ul>

<li><strong>Self-Efficacy</strong> - Believing in your abilities.</li>

<li><strong>Growth Mindset</strong> - Learning from mistakes.</li>

<li><strong>Optimism</strong> - Expecting positive outcomes.</li>

<li><strong>Locus of Control</strong> - Believing actions influence results.</li>

<li><strong>Self-Worth</strong> - Recognizing personal value.</li>

<li><strong>Confidence</strong> - Trusting yourself and your decisions.</li>

</ul>

`;

}

/* Attitudes */

function showAttitudes(){

infoBox.innerHTML = `

<h3>😊 Attitudes</h3>

<ul>

<li><strong>Positive Attitude</strong> - Approaching situations with optimism.</li>

<li><strong>Open-Mindedness</strong> - Accepting new ideas.</li>

<li><strong>Tolerance</strong> - Respecting differences.</li>

<li><strong>Confidence</strong> - Believing in your capabilities.</li>

<li><strong>Empathy</strong> - Understanding others' feelings.</li>

<li><strong>Professionalism</strong> - Maintaining a positive work ethic.</li>

</ul>

`;

}

/* Character */

function showCharacter(){

infoBox.innerHTML = `

<h3>🏆 Character Traits</h3>

<ul>

<li><strong>Trustworthiness</strong> - Being reliable and honest.</li>

<li><strong>Respectfulness</strong> - Showing consideration to others.</li>

<li><strong>Responsibility</strong> - Taking ownership of actions.</li>

<li><strong>Caring</strong> - Showing concern for others.</li>

<li><strong>Citizenship</strong> - Contributing positively to society.</li>

<li><strong>Fairness</strong> - Making unbiased decisions.</li>

<li><strong>Courage</strong> - Doing the right thing even when difficult.</li>

</ul>

`;

}

/* Scroll Reveal Animation */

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

/* Badge Hover Effect */

const badges = document.querySelectorAll(".badges span");

badges.forEach(badge => {

badge.addEventListener("mouseenter", () => {

badge.style.transform = "scale(1.1)";

});

badge.addEventListener("mouseleave", () => {

badge.style.transform = "scale(1)";

});

});

/* Card Hover Animation */

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

card.addEventListener("mouseenter", () => {

card.style.transform = "translateY(-10px)";

});

card.addEventListener("mouseleave", () => {

card.style.transform = "translateY(0)";

});

});