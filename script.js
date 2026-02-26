// ================= AI ANALYZER =================

function recommendDoctor(){

    const input = document.getElementById("symptoms");
    if(!input) return;

    const text = input.value.toLowerCase().trim();

    if(text === ""){
        alert("Please describe your symptoms.");
        return;
    }

    const specialistDB = {

        "Cardiologist": [
            "chest","heart","breath","bp","pressure",
            "palpitation","cardiac","shortness of breath"
        ],

        "Dermatologist": [
            "skin","rash","itch","acne","allergy",
            "pimple","eczema","fungal"
        ],

        "Neurologist": [
            "headache","brain","migraine","dizziness",
            "seizure","memory","numbness","stroke"
        ],

        "Surgeon": [
            "fracture","bone","injury","surgery",
            "accident","cut","wound","operation"
        ],

        "ENT Specialist": [
            "ear","nose","throat","sinus",
            "hearing","voice","tonsil"
        ],

        "Oncologist": [
            "cancer","tumor","chemotherapy",
            "lump","malignant","biopsy"
        ],

        "Psychiatrist": [
            "anxiety","depression","stress",
            "mental","panic","sleep","insomnia"
        ],

        "General Physician": [
            "fever","cold","cough","pain",
            "weakness","infection","body ache"
        ]
    };

    let bestMatch = "General Physician";
    let maxScore = 0;

    for(let specialist in specialistDB){

        let score = 0;

        specialistDB[specialist].forEach(keyword=>{
            if(text.includes(keyword)) score++;
        });

        if(score > maxScore){
            maxScore = score;
            bestMatch = specialist;
        }
    }

    const resultDiv = document.getElementById("result");

    if(resultDiv){
        resultDiv.innerHTML = `
            <span>AI Recommendation:</span>
            You should consult a <b>${bestMatch}</b>.
        `;
    }

    showDoctors(bestMatch);
}


// ================= DOCTOR DATABASE =================

const doctorDB = {

    "Surgeon": [
        {
            name:"Dr. Sharma",
            exp:17,
            qualification:"MBBS, MS (General Surgery)",
            hospital:"Apollo Hospital, Delhi",
            fee:800,
            rating:4.8,
            availability:"Mon-Sat",
            bio:"Specialist in trauma surgery, fracture repair, and emergency surgical procedures."
        },
        {
            name:"Dr. Mehta",
            exp:14,
            qualification:"MBBS, MS",
            hospital:"Fortis Hospital, Mumbai",
            fee:700,
            rating:4.6,
            availability:"Mon-Fri",
            bio:"Expert in laparoscopic and minimally invasive surgeries."
        },
        {
            name:"Dr. Chawla",
            exp:20,
            qualification:"MBBS, MS, MCh",
            hospital:"Max Healthcare, Gurgaon",
            fee:950,
            rating:4.9,
            availability:"Mon-Sat",
            bio:"Senior consultant with 20 years of complex surgical experience."
        },
        {
            name:"Dr. Khanna",
            exp:12,
            qualification:"MBBS, MS",
            hospital:"AIIMS, Delhi",
            fee:650,
            rating:4.5,
            availability:"Tue-Sun",
            bio:"Experienced in abdominal and general surgeries."
        },
        {
            name:"Dr. Iyer",
            exp:22,
            qualification:"MBBS, MS, Fellowship (UK)",
            hospital:"Manipal Hospital, Bangalore",
            fee:1000,
            rating:4.9,
            availability:"Mon-Fri",
            bio:"Internationally trained surgeon specializing in advanced procedures."
        }
    ],

    "Cardiologist": [
        {
            name:"Dr. Arora",
            exp:15,
            qualification:"MBBS, MD, DM (Cardiology)",
            hospital:"Apollo Heart Institute",
            fee:900,
            rating:4.7,
            availability:"Mon-Sat",
            bio:"Heart specialist treating cardiac disorders and hypertension."
        },
        {
            name:"Dr. Reddy",
            exp:18,
            qualification:"MBBS, DM (Cardiology)",
            hospital:"Yashoda Hospital",
            fee:950,
            rating:4.8,
            availability:"Mon-Fri",
            bio:"Expert in angioplasty and heart rhythm disorders."
        },
        {
            name:"Dr. Malhotra",
            exp:11,
            qualification:"MBBS, MD",
            hospital:"Fortis Escorts",
            fee:750,
            rating:4.5,
            availability:"Mon-Sat",
            bio:"Specialist in preventive cardiology and lifestyle heart management."
        },
        {
            name:"Dr. Pillai",
            exp:21,
            qualification:"MBBS, DM",
            hospital:"Amrita Hospital",
            fee:1100,
            rating:4.9,
            availability:"Mon-Sat",
            bio:"Senior cardiologist handling complex heart surgeries."
        },
        {
            name:"Dr. Bhatia",
            exp:13,
            qualification:"MBBS, MD",
            hospital:"Max Super Speciality",
            fee:850,
            rating:4.6,
            availability:"Tue-Sun",
            bio:"Experienced in heart disease management and rehabilitation."
        }
    ],

    "Dermatologist": [
        {
            name:"Dr. Gupta",
            exp:12,
            qualification:"MBBS, MD (Dermatology)",
            hospital:"Skin Care Clinic",
            fee:600,
            rating:4.6,
            availability:"Mon-Sat",
            bio:"Treats acne, allergies, and chronic skin conditions."
        },
        {
            name:"Dr. Nair",
            exp:10,
            qualification:"MBBS, MD",
            hospital:"Care Hospital",
            fee:550,
            rating:4.4,
            availability:"Mon-Fri",
            bio:"Specialist in cosmetic dermatology and laser treatments."
        },
        {
            name:"Dr. Joshi",
            exp:8,
            qualification:"MBBS, DDVL",
            hospital:"City Skin Center",
            fee:500,
            rating:4.3,
            availability:"Mon-Sat",
            bio:"Focused on fungal infections and pediatric dermatology."
        },
        {
            name:"Dr. Oberoi",
            exp:16,
            qualification:"MBBS, MD",
            hospital:"Fortis Hospital",
            fee:750,
            rating:4.7,
            availability:"Mon-Sat",
            bio:"Expert in eczema and psoriasis management."
        },
        {
            name:"Dr. Thomas",
            exp:14,
            qualification:"MBBS, MD",
            hospital:"St. John's Hospital",
            fee:700,
            rating:4.6,
            availability:"Mon-Fri",
            bio:"Experienced in skin surgeries and cosmetic procedures."
        }
    ],

    "Neurologist": [
        {
            name:"Dr. Verma",
            exp:16,
            qualification:"MBBS, DM (Neurology)",
            hospital:"AIIMS Delhi",
            fee:1000,
            rating:4.8,
            availability:"Mon-Fri",
            bio:"Specialist in stroke and epilepsy management."
        },
        {
            name:"Dr. Singh",
            exp:13,
            qualification:"MBBS, DM",
            hospital:"Max Hospital",
            fee:900,
            rating:4.6,
            availability:"Mon-Sat",
            bio:"Expert in migraine and nerve disorder treatment."
        },
        {
            name:"Dr. Mukherjee",
            exp:19,
            qualification:"MBBS, DM",
            hospital:"Apollo Hospital",
            fee:1100,
            rating:4.9,
            availability:"Mon-Sat",
            bio:"Senior neurologist specializing in brain disorders."
        },
        {
            name:"Dr. Kulkarni",
            exp:9,
            qualification:"MBBS, MD",
            hospital:"Ruby Hall Clinic",
            fee:750,
            rating:4.4,
            availability:"Mon-Fri",
            bio:"Focuses on memory disorders and Parkinson’s disease."
        },
        {
            name:"Dr. Menon",
            exp:15,
            qualification:"MBBS, DM",
            hospital:"Amrita Hospital",
            fee:950,
            rating:4.7,
            availability:"Tue-Sun",
            bio:"Experienced in neuro rehabilitation and nerve injuries."
        }
    ],

    "Oncologist": [
        {
            name:"Dr. Rao",
            exp:19,
            qualification:"MBBS, MD (Oncology)",
            hospital:"Tata Memorial Hospital",
            fee:1200,
            rating:4.9,
            availability:"Mon-Fri",
            bio:"Expert in cancer diagnosis and chemotherapy treatment."
        },
        {
            name:"Dr. Bhattacharya",
            exp:22,
            qualification:"MBBS, DM",
            hospital:"AIIMS Delhi",
            fee:1300,
            rating:5.0,
            availability:"Mon-Sat",
            bio:"Senior oncologist with vast experience in tumor management."
        },
        {
            name:"Dr. Desai",
            exp:14,
            qualification:"MBBS, MD",
            hospital:"Fortis Hospital",
            fee:1000,
            rating:4.7,
            availability:"Mon-Sat",
            bio:"Specialist in breast and lung cancer treatment."
        },
        {
            name:"Dr. Kapoor",
            exp:17,
            qualification:"MBBS, DM",
            hospital:"Apollo Hospital",
            fee:1100,
            rating:4.8,
            availability:"Mon-Fri",
            bio:"Focused on radiation oncology and advanced therapies."
        }
    ],

    "Psychiatrist": [
        {
            name:"Dr. Kapoor",
            exp:11,
            qualification:"MBBS, MD (Psychiatry)",
            hospital:"Mind Care Clinic",
            fee:700,
            rating:4.6,
            availability:"Mon-Sat",
            bio:"Specialist in anxiety and depression management."
        },
        {
            name:"Dr. Sethi",
            exp:9,
            qualification:"MBBS, DPM",
            hospital:"Healing Minds Center",
            fee:600,
            rating:4.5,
            availability:"Mon-Fri",
            bio:"Expert in stress, panic disorders and therapy."
        },
        {
            name:"Dr. Anand",
            exp:15,
            qualification:"MBBS, MD",
            hospital:"Fortis Hospital",
            fee:850,
            rating:4.8,
            availability:"Mon-Sat",
            bio:"Experienced in cognitive behavioral therapy."
        },
        {
            name:"Dr. Prakash",
            exp:13,
            qualification:"MBBS, MD",
            hospital:"Max Healthcare",
            fee:800,
            rating:4.7,
            availability:"Mon-Fri",
            bio:"Specialist in insomnia and mood disorders."
        }
    ],

    "ENT Specialist": [
        {
            name:"Dr. Sinha",
            exp:9,
            qualification:"MBBS, MS (ENT)",
            hospital:"City ENT Clinic",
            fee:500,
            rating:4.3,
            availability:"Mon-Sat",
            bio:"Treats ear infections and sinus issues."
        },
        {
            name:"Dr. Tandon",
            exp:12,
            qualification:"MBBS, MS",
            hospital:"Fortis Hospital",
            fee:650,
            rating:4.5,
            availability:"Mon-Fri",
            bio:"Specialist in tonsil and throat disorders."
        },
        {
            name:"Dr. Rajan",
            exp:7,
            qualification:"MBBS, DLO",
            hospital:"Care Hospital",
            fee:450,
            rating:4.2,
            availability:"Mon-Sat",
            bio:"Expert in hearing loss and nasal allergies."
        },
        {
            name:"Dr. Chatterjee",
            exp:16,
            qualification:"MBBS, MS",
            hospital:"Apollo Hospital",
            fee:750,
            rating:4.8,
            availability:"Mon-Sat",
            bio:"Senior ENT consultant with 16 years experience."
        }
    ],

    "General Physician": [
        {
            name:"Dr. Kumar",
            exp:8,
            qualification:"MBBS, MD",
            hospital:"City Care Clinic",
            fee:500,
            rating:4.4,
            availability:"Mon-Sat",
            bio:"Treats fever, infections and general health conditions."
        },
        {
            name:"Dr. Bansal",
            exp:10,
            qualification:"MBBS, MD",
            hospital:"LifeLine Hospital",
            fee:600,
            rating:4.6,
            availability:"Mon-Sat",
            bio:"Focused on preventive healthcare and chronic diseases."
        },
        {
            name:"Dr. Agarwal",
            exp:6,
            qualification:"MBBS",
            hospital:"Community Health Center",
            fee:400,
            rating:4.2,
            availability:"Mon-Fri",
            bio:"General health and routine checkup specialist."
        },
        {
            name:"Dr. Jain",
            exp:14,
            qualification:"MBBS, MD",
            hospital:"Max Hospital",
            fee:700,
            rating:4.7,
            availability:"Mon-Sat",
            bio:"Experienced physician for lifestyle diseases."
        },
        {
            name:"Dr. Mishra",
            exp:18,
            qualification:"MBBS, MD",
            hospital:"Apollo Clinic",
            fee:800,
            rating:4.8,
            availability:"Mon-Sat",
            bio:"Senior consultant with 18 years experience."
        }
    ]
};


// ================= SHOW DOCTORS =================

function showDoctors(type){

    const container = document.getElementById("doctorList");
    if(!container) return;

    container.innerHTML = "";

    doctorDB[type].forEach((doc,index)=>{

        const card = document.createElement("div");
        card.className = "doctor-card";

        card.innerHTML = `
            <div>
                <div class="doctor-name">${doc.name}</div>
                <div class="doctor-exp">${doc.exp} Years Experience</div>
            </div>
            <button class="btn btn-sm btn-outline-primary view-btn">
                View Profile
            </button>
        `;

        // Select doctor for booking
        card.onclick = (e)=>{
            if(e.target.classList.contains("view-btn")) return;

            document.querySelectorAll(".doctor-card")
                .forEach(c=>c.classList.remove("active-doctor"));

            card.classList.add("active-doctor");

            localStorage.setItem("selectedDoctor",
                `${doc.name} (${doc.exp} yrs)`
            );
        };

        // View profile button
        card.querySelector(".view-btn").onclick = (e)=>{
            e.stopPropagation();
            localStorage.setItem("viewDoctor", JSON.stringify(doc));
            window.location.href = "doctor.html";
        };

        container.appendChild(card);

        if(index === 0) card.click();
    });
}


// ================= CONFIRM BOOKING =================

function confirmBooking(){

    const name = document.getElementById("patientName")?.value.trim();
    const age = document.getElementById("patientAge")?.value.trim();
    const gender = document.getElementById("patientGender")?.value;
    const contact = document.getElementById("patientContact")?.value.trim();
    const day = document.getElementById("day")?.value;
    const time = document.getElementById("time")?.value;
    const doctor = localStorage.getItem("selectedDoctor") || "Not Selected";

    if(!name || !age || !gender || !contact || !day || !time){
        alert("Please fill all details.");
        return;
    }

    const bookingId = "DOC" + Math.floor(100000 + Math.random()*900000);

    localStorage.setItem("bookingDoctor", doctor);
    localStorage.setItem("bookingDate", day);
    localStorage.setItem("bookingTime", time);
    localStorage.setItem("bookingId", bookingId);

    localStorage.setItem("patientName", name);
    localStorage.setItem("patientAge", age);
    localStorage.setItem("patientGender", gender);
    localStorage.setItem("patientContact", contact);

    window.location.href = "confirmation.html";
}
// ================= TIME SLOT SELECTION =================

function selectTime(element){

    // Remove active from all buttons
    document.querySelectorAll(".time-btn")
        .forEach(btn => btn.classList.remove("active"));

    // Add active to selected
    element.classList.add("active");

    // Store selected time in hidden input
    document.getElementById("time").value = element.innerText;
}



// ================= LOAD CONFIRMATION =================

document.addEventListener("DOMContentLoaded", function(){

    if(document.getElementById("confirmDoctor")){

        document.getElementById("bookingId").innerText =
            localStorage.getItem("bookingId") || "-";

        document.getElementById("confirmDoctor").innerText =
            localStorage.getItem("bookingDoctor") || "-";

        document.getElementById("confirmDate").innerText =
            localStorage.getItem("bookingDate") || "-";

        document.getElementById("confirmTime").innerText =
            localStorage.getItem("bookingTime") || "-";

        document.getElementById("confirmName").innerText =
            localStorage.getItem("patientName") || "-";

        document.getElementById("confirmAge").innerText =
            localStorage.getItem("patientAge") || "-";

        document.getElementById("confirmGender").innerText =
            localStorage.getItem("patientGender") || "-";

        document.getElementById("confirmContact").innerText =
            localStorage.getItem("patientContact") || "-";
    }

});
 // ================= LOAD DOCTOR PROFILE =================

document.addEventListener("DOMContentLoaded", function(){

    const profileDiv = document.getElementById("doctorProfile");

    if(profileDiv){

        const doctor = JSON.parse(localStorage.getItem("viewDoctor"));

        if(!doctor){
            profileDiv.innerHTML = "<p>No doctor selected.</p>";
            return;
        }

        profileDiv.innerHTML = `
            <p><strong>Name:</strong> ${doctor.name}</p>
            <p><strong>Experience:</strong> ${doctor.exp} Years</p>
            <p><strong>Qualification:</strong> ${doctor.qualification}</p>
            <p><strong>Hospital:</strong> ${doctor.hospital}</p>
            <p><strong>Consultation Fee:</strong> ₹${doctor.fee}</p>
            <p><strong>About:</strong> ${doctor.bio}</p>
        `;
    }
});

function goBack(){
    window.history.back();
}