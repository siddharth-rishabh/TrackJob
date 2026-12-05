const totalApplications = document.querySelectorAll(".totalApplication");
const rejectedApplications = document.querySelector("#rejectedApplication");
const inProgressApplication = document.querySelector("#inProgressApplication");
const selectedApplication = document.querySelector("#selectedApplication");
const totalSummary = document.querySelector("#totalSummary");
const resumeShortlisted = document.querySelector("#resumeShortlisted");
const interviewingApplication = document.querySelector("#interviewingApplication");
const finalStatus= document.querySelector("#finalStatus");
const card= document.querySelector(".appliedCards");
const shortlistedCard= document.querySelector(".shortlistedCards");

const data=[
    {
    name:"Razorpay",
    role:"Software Engineer",
    package:"7",
    type:"Full-time",
    location:"Gurgaon",
    mode:"On-site",
    appliedDate:"03-12-2026",
    source:"Naukari",
    status:"Applied",
    remarks:" "
},
 {
    name:"Zoho",
    role:"Software Developer",
    package:"5",
    type:"Full-time",
    location:"Gurgaon",
    mode:"On-site",
    appliedDate:"03-12-2026",
    source:"Referral",
    status:"Interviewing",
    remarks:" "
},
 {
    name:"Groww",
    role:"React Developer Intern",
    package:"7",
    type:"Internship",
    location:"Gurgaon",
    mode:"On-site",
    appliedDate:"03-12-2026",
    source:"LinkedIn",
    status:"Selected",
    remarks:" "
},
{
    name:"Zerodha",
    role:"Software Developer Intern",
    package:"5",
    type:"Internship",
    location:"Gurgaon",
    mode:"On-site",
    appliedDate:"03-12-2026",
    source:"Career",
    status:"Shortlisted",
    remarks:" "
},
{
    name:"Notion",
    role:"Software Engineer",
    package:"12",
    type:"Full-time",
    location:"Noida",
    mode:"On-site",
    appliedDate:"03-12-2026",
    source:"Career",
    status:"Rejected",
    remarks:" "
}]

let total = data.length;
let rejected = data.filter(a=>a.status=="Rejected").length;
let selected = data.filter(a=>a.status=="Selected").length;
let interviewing = data.filter(a=>a.status=="Interviewing").length;
let shortlisted = data.filter(a=>a.status=="Shortlisted");
let applied= data.filter(a=>a.status=="Applied");
let inProgress = total-(rejected + selected);

totalApplications.textContent= total;
rejectedApplications.textContent= rejected;
selectedApplication.textContent= selected;
inProgressApplication.textContent = inProgress;

inProgressSummary.textContent = `${total} applied, ${shortlisted.length} shortlisted, ${interviewing} interviewing`
totalSummary.textContent = `${inProgress} in progress, ${rejected} closed`

totalApplications.forEach(element => {
    element.textContent = total;
});

resumeShortlisted.textContent = shortlisted.length;
interviewingApplication.textContent = interviewing;
finalStatus.textContent = selected+rejected;

applied.forEach(item=>{
    const li= document.createElement("li");

    li.innerHTML=`
              <article class="job job--applied">
                <div class="job__top">
                  <h4 class="job__company">${item.name}</h4>
                  <button type="button" class="icon-btn" aria-label="Edit Razorpay application"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 2.5l3 3L6 13H3v-3z"/></svg></button>
                </div>
                <p class="job__role">${item.role}</p>
                <p class="job__info"><span class="job__pay">${item.package} LPA</span><span>${item.location}</span></p>
                <p class="job__tags"><span class="status">${item.status}</span><span class="tag">[type]</span></p>
                <p class="job__date">Applied <time datetime="2026-11-27">[date]</time></p>
              </article>`

            card.appendChild(li);

})

shortlisted.forEach(item=>{
    const li= document.createElement("li");

    li.innerHTML=`
                  <article class="job job--applied">
                <div class="job__top">
                  <h4 class="job__company">${item.name}</h4>
                  <button type="button" class="icon-btn" aria-label="Edit Razorpay application"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 2.5l3 3L6 13H3v-3z"/></svg></button>
                </div>
                <p class="job__role">${item.role}</p>
                <p class="job__info"><span class="job__pay">${item.package} LPA</span><span>${item.location}</span></p>
                <p class="job__tags"><span class="status">${item.status}</span><span class="tag">[type]</span></p>
                <p class="job__date">Applied <time datetime="2026-11-27">[date]</time></p>
              </article>`

           shortlistedCard.appendChild(li);

})

shortlisted.forEach(item=>{
    const li= document.createElement("li");

    li.innerHTML=`
                  <article class="job job--applied">
                <div class="job__top">
                  <h4 class="job__company">${item.name}</h4>
                  <button type="button" class="icon-btn" aria-label="Edit Razorpay application"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 2.5l3 3L6 13H3v-3z"/></svg></button>
                </div>
                <p class="job__role">${item.role}</p>
                <p class="job__info"><span class="job__pay">${item.package} LPA</span><span>${item.location}</span></p>
                <p class="job__tags"><span class="status">${item.status}</span><span class="tag">[type]</span></p>
                <p class="job__date">Applied <time datetime="2026-11-27">[date]</time></p>
              </article>`

           shortlistedCard.appendChild(li);

})
