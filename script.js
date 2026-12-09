const totalApplications = document.querySelectorAll(".totalApplication");
const rejectedApplications = document.querySelector("#rejectedApplication");
const inProgressApplication = document.querySelector("#inProgressApplication");
const selectedApplication = document.querySelector("#selectedApplication");
const totalSummary = document.querySelector("#totalSummary");
const resumeShortlisted = document.querySelector("#resumeShortlisted");
const interviewingApplication = document.querySelector("#interviewingApplication");
const finalStatus= document.querySelector("#finalStatus");
const appliedCard= document.querySelector(".appliedCards");
const shortlistedCard= document.querySelector(".shortlistedCards");
const interviewingCard= document.querySelector(".interviewingCard");
const finalCard= document.querySelector(".finalCard");
const inProgressSummary = document.querySelector("#inProgressSummary");
const board = document.querySelector(".board");
const searchInp = document.querySelector("#searchInput");
const statusFilter = document.querySelector("#statusFilter").value;
const searchBtn = document.querySelector("#searchBtn");
const searchResults = document.querySelector("#searchResults");
const resultsList = document.querySelector("#resultsList");

//Form handelling
const companyName = document.querySelector("#company");
const jobRole = document.querySelector("#role");
const jobPackage = document.querySelector("#package");
const jobType = document.querySelector("#type");
const jobLocation = document.querySelector("#location");
const jobMode = document.querySelector("#mode");
const jobDate = document.querySelector("#date");
const jobSource = document.querySelector("#source");
const jobStatus = document.querySelector("#status");
const jobRemarks = document.querySelector("#remarks");
const saveBtn = document.querySelector(".saveBtn");
const form = document.querySelector(".form");
 let editId = null;


const data=[
    {
    id:1,
    name:"Razorpay",
    role:"Software Engineer",
    package:"7",
    type:"Full-time",
    location:"Gurgaon",
    mode:"On-site",
    appliedDate:"2026-12-03",
    source:"Naukari",
    status:"Applied",
    remarks:" "
},
 {
    id: 2,
    name:"Zoho",
    role:"Software Developer",
    package:"5",
    type:"Full-time",
    location:"Gurgaon",
    mode:"On-site",
    appliedDate:"2026-12-03",
    source:"Referral",
    status:"Interviewing",
    remarks:" "
},
 {
    id:3,
    name:"Groww",
    role:"React Developer Intern",
    package:"7",
    type:"Internship",
    location:"Gurgaon",
    mode:"On-site",
    appliedDate:"2026-12-03",
    source:"LinkedIn",
    status:"Selected",
    remarks:" "
},
{
    id:4,
    name:"Zerodha",
    role:"Software Developer Intern",
    package:"5",
    type:"Internship",
    location:"Gurgaon",
    mode:"On-site",
    appliedDate:"2026-12-03",
    source:"Career",
    status:"Resume Shortlisted",
    remarks:" "
},
{
    id:5,
    name:"Notion",
    role:"Software Engineer",
    package:"12",
    type:"Full-time",
    location:"Noida",
    mode:"On-site",
    appliedDate:"2026-12-03",
    source:"Career",
    status:"Rejected",
    remarks:" "
}]

let nextId=6;

function renderDashboard(){
let total = data.length;
let rejected = data.filter(a=>a.status=="Rejected").length;
let selected = data.filter(a=>a.status=="Selected").length;
let interviewing = data.filter(a=>a.status=="Interviewing");
let shortlisted = data.filter(a=>a.status=="Resume Shortlisted");
let applied= data.filter(a=>a.status=="Applied");
let finalStatusApplications= data.filter(a=>a.status=="Rejected" || a.status=="Selected");
let inProgress = total-(rejected + selected);

rejectedApplications.textContent= rejected;
selectedApplication.textContent= selected;
inProgressApplication.textContent = inProgress;

inProgressSummary.textContent = `${applied.length} applied, ${shortlisted.length} shortlisted, ${interviewing.length} interviewing`
totalSummary.textContent = `${inProgress} in progress, ${rejected} closed`

totalApplications.forEach(element => {
    element.textContent = applied.length;
});

resumeShortlisted.textContent = shortlisted.length;
interviewingApplication.textContent = interviewing.length;
finalStatus.textContent = selected+rejected;

function showData(category, card){
    card.innerHTML=" ";
    category.forEach(item=>{
    const li= document.createElement("li");

    li.innerHTML=`
              <article class="job job--applied">
                <div class="job__top">
                  <h4 class="job__company">${item.name}</h4>
                  <button type="button" class="icon-btn" aria-label="Edit Razorpay application" data-id="${item.id}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 2.5l3 3L6 13H3v-3z"/></svg></button>
                  <button class="delete-btn" data-id="${item.id}">Delete</button>
                </div>
                <p class="job__role">${item.role}</p>
                <p class="job__info"><span class="job__pay">${item.package} LPA</span><span>${item.location}</span></p>
                <p class="job__tags"><span class="status">${item.status}</span><span class="tag">${item.type}</span></p>
                <p class="job__date">Applied on <time datetime="2026-11-27">${item.appliedDate}</time></p>
              </article>`

            card.appendChild(li);

})
}



showData(applied, appliedCard);
showData(shortlisted, shortlistedCard);
showData(interviewing, interviewingCard);
showData(finalStatusApplications, finalCard);

}

board.addEventListener("click", (e)=>{
    const editBtn= e.target.closest(".icon-btn");
    const dltBtn= e.target.closest(".delete-btn");

    if(dltBtn){
        const applicationId = Number(dltBtn.dataset.id);
        const index = data.findIndex((item=> item.id === applicationId));

        data.splice(index, 1);
        renderDashboard();
        return;
    }

    if(!editBtn){
        return;
    }
    const applicationId= Number(editBtn.dataset.id);
    console.log(editBtn);
    console.log(applicationId);
    // const result = data.find(applicationId);
    const application = data.find((item)=> item.id === applicationId);
    console.log(application);
    window.location.hash = "add-application";
    companyName.value = application.name;
    jobRole.value = application.role;
    jobPackage.value = application.package;
    jobType.value = application.type;
    jobLocation.value = application.location;
    jobMode.value = application.mode;
    jobDate.value = application.appliedDate;
    jobSource.value = application.source;
    jobStatus.value = application.status;
    jobRemarks.value = application.remarks;


    editId = application.id;
})


//form handelling
function saveApplication (e){
    e.preventDefault();

    const application = {
    name: companyName.value,
    role: jobRole.value,
    package: jobPackage.value,
    type: jobType.value,
    location: jobLocation.value,
    mode: jobMode.value,
    appliedDate: jobDate.value,
    source: jobSource.value,
    status: jobStatus.value,
    remarks:" "
    };

    if(editId!==null){
        const index = data.findIndex((item)=> item.id===editId);
        application.id = editId;
        data.splice(index,1, application);
    }else{
        application.id = nextId++;
        data.push(application);   
    }

    editId = null;
    renderDashboard();
    form.reset();
     window.location.hash = "dashboard";
    console.log("saved");
    console.log(data);

   
}
saveBtn.addEventListener("click", saveApplication);


// searching and filtering
function searching(){
    const srchInput = searchInp.value.toLowerCase();
    const dataSearch = data.filter(item => Object.values(item).join(" ").toLowerCase().includes(srchInput));
    resultsList.innerHTML = "";
    dataSearch.forEach((item)=>{
        const card = document.createElement("div");
        card.innerHTML = `<article class="job job--applied">
                <div class="job__top">
                  <h4 class="job__company">${item.name}</h4>
                  <button type="button" class="icon-btn" aria-label="Edit Razorpay application" data-id="${item.id}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 2.5l3 3L6 13H3v-3z"/></svg></button>
                  <button class="delete-btn" data-id="${item.id}">Delete</button>
                </div>
                <p class="job__role">${item.role}</p>
                <p class="job__info"><span class="job__pay">${item.package} LPA</span><span>${item.location}</span></p>
                <p class="job__tags"><span class="status">${item.status}</span><span class="tag">${item.type}</span></p>
                <p class="job__date">Applied on <time datetime="2026-11-27">${item.appliedDate}</time></p>
              </article>`

              resultsList.appendChild(card);

              console.log(card);
})
document.querySelector("#pipeline").hidden = true;
searchResults.hidden = false;
}
searchBtn.addEventListener("click", searching);



// const data = localStorage.setItem('applications', JSON.stringify(applications))

renderDashboard();