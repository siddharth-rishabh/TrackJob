const totalApplications = document.querySelector("#totalApplication");
const rejectedApplications = document.querySelector("#rejectedApplication");
const progressApplication = document.querySelector("#progressApplication");
const selectedApplication = document.querySelector("#selectedApplication");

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


totalApplications.textContent= data.length;
rejectedApplications.textContent= data.filter(a=>a.status=="Rejected").length;
selectedApplication.textContent= data.filter(a=>a.status=="Selected").length;