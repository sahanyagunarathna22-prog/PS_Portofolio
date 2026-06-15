const tips = document.getElementById("tips");

function showChecklist(){

tips.innerHTML = `

<h3>✅ Daily Grooming Checklist</h3>

<ul>
<li>Take a bath and maintain personal hygiene.</li>
<li>Wear clean and fresh clothes.</li>
<li>Brush teeth and maintain oral care.</li>
<li>Keep hair neat and manageable.</li>
<li>Trim and clean nails regularly.</li>
<li>Use deodorant moderately.</li>
<li>Check overall appearance before leaving.</li>
</ul>

`;

}

function showInterview(){

tips.innerHTML = `

<h3>💼 Interview Preparation Checklist</h3>

<ul>
<li>Choose and iron clothes the previous night.</li>
<li>Clean and polish shoes.</li>
<li>Prepare CV and certificates.</li>
<li>Carry a notebook and pen.</li>
<li>Charge phone and laptop.</li>
<li>Check travel arrangements and timing.</li>
<li>Arrive early and freshen up before entering.</li>
</ul>

`;

}

showChecklist();

/* Scroll Animation */

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},{
threshold:0.15
});

document.querySelectorAll(".reveal").forEach(section => {

observer.observe(section);

});

