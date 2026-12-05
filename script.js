const totalApplications = document.querySelectorAll(".totalApplication");
const rejectedApplications = document.querySelector("#rejectedApplication");
const inProgressApplication = document.querySelector("#inProgressApplication");
const selectedApplication = document.querySelector("#selectedApplication");
const totalSummary = document.querySelector("#totalSummary");
const resumeShortlisted = document.querySelector("#resumeShortlisted");
const interviewingApplication = document.querySelector("#interviewingApplication");
const finalStatus= document.querySelector("#finalStatus");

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
}]

let total = data.length;
let rejected = data.filter(a=>a.status=="Rejected").length;
let selected = data.filter(a=>a.status=="Selected").length;
let interviewing = data.filter(a=>a.status=="Interviewing").length;
let shortlisted = data.filter(a=>a.status=="Shortlisted").length;
let inProgress = total-(rejected + selected);

totalApplications.textContent= total;
rejectedApplications.textContent= rejected;
selectedApplication.textContent= selected;
inProgressApplication.textContent = inProgress;

inProgressSummary.textContent = `${total} applied, ${shortlisted} shortlisted, ${interviewing} interviewing`
totalSummary.textContent = `${inProgress} in progress, ${rejected} closed`

totalApplications.forEach(element => {
    element.textContent = total;
});

resumeShortlisted.textContent = shortlisted;
interviewingApplication.textContent = interviewing;
finalStatus.textContent = selected+rejected;