function reveal(){
    const reveals=document.querySelectorAll('.reveal');

    reveals.forEach(item=>{
        const top=item.getBoundingClientRect().top;
        const height=window.innerHeight;

        if(top < height-100){
            item.classList.add('active');
        }
    });
}

window.addEventListener('scroll',reveal);
reveal();

const tips = document.getElementById("tips");

function showGood(){

tips.innerHTML = `
<h3>✅ What Should Be Included</h3>
<ul>
<li>Relevant educational qualifications</li>
<li>Professional experience</li>
<li>Technical and soft skills</li>
<li>Achievements and certifications</li>
<li>Accurate contact information</li>
<li>Professional summary</li>
</ul>
`;

}

function showBad(){

tips.innerHTML = `
<h3>❌ Common Mistakes</h3>
<ul>
<li>Spelling and grammar mistakes</li>
<li>False information</li>
<li>Poor formatting</li>
<li>Outdated information</li>
<li>Irrelevant details</li>
<li>Unprofessional email addresses</li>
</ul>
`;

}

showGood();

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

});

document.querySelectorAll(".reveal").forEach(section=>{

observer.observe(section);

});