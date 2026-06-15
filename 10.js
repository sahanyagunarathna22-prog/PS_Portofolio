const reveals = document.querySelectorAll(".reveal");

function revealSections(){
    reveals.forEach(section=>{
        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);
const tips = document.getElementById("tips");

function showEthics(){

tips.innerHTML = `

<h3>✅ Ethical Behaviour</h3>

<ul>

<li>Be honest and trustworthy</li>

<li>Protect user privacy</li>

<li>Maintain confidentiality</li>

<li>Respect intellectual property</li>

<li>Follow professional standards</li>

<li>Avoid discrimination</li>

</ul>

`;

}

function showUnethical(){

tips.innerHTML = `

<h3>❌ Unethical Behaviour</h3>

<ul>

<li>Misusing confidential information</li>

<li>Accepting bribes</li>

<li>Software piracy and plagiarism</li>

<li>Ignoring user privacy</li>

<li>Releasing unsafe software</li>

<li>Discriminatory practices</li>

</ul>

`;

}

showEthics();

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