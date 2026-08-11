// Scholarship information

var scholarships = [
    {
        name: "Oxford Reach Scholarship",
        country: "UK",
        level: "Undergraduate",
        funding: "Fully Funded",
        deadline: "15 December 2026"
    },

    {
        name: "Harvard Financial Aid",
        country: "USA",
        level: "Masters",
        funding: "Full Tuition",
        deadline: "20 November 2026"
    },

    {
        name: "Canada Future Leaders Scholarship",
        country: "Canada",
        level: "Undergraduate",
        funding: "Partial Funding",
        deadline: "10 October 2026"
    },

    {
        name: "MIT Innovation Scholarship",
        country: "USA",
        level: "Masters",
        funding: "Fully Funded",
        deadline: "25 September 2026"
    }
];



// Display scholarships

function showScholarships() {

    var box = document.getElementById("scholarshipList");

    box.innerHTML = "";


    var search =
    document.getElementById("searchBox").value.toLowerCase();


    var country =
    document.getElementById("countrySelect").value;


    var level =
    document.getElementById("levelSelect").value;



    for(var i = 0; i < scholarships.length; i++) {


        var item = scholarships[i];


        if(
            item.name.toLowerCase().includes(search) &&
            (country == "All" || item.country == country) &&
            (level == "All" || item.level == level)
        ) {


            box.innerHTML +=

            "<div class='card'>" +

            "<h3>" + item.name + "</h3>" +

            "<p>Country: " + item.country + "</p>" +

            "<p>Level: " + item.level + "</p>" +

            "<p>Funding: " + item.funding + "</p>" +

            "<p>Deadline: " + item.deadline + "</p>" +

            "<button onclick='saveScholarship(" + i + ")'>Save</button>" +

            "</div>";

        }

    }

}




// Save scholarship

function saveScholarship(index) {


    var saved = 
    JSON.parse(localStorage.getItem("saved")) || [];


    saved.push(scholarships[index]);


    localStorage.setItem(
        "saved",
        JSON.stringify(saved)
    );


    alert("Scholarship saved!");

    showSaved();

}





// Show saved scholarships

function showSaved() {


    var box = document.getElementById("savedList");


    box.innerHTML = "";


    var saved =
    JSON.parse(localStorage.getItem("saved")) || [];



    for(var i = 0; i < saved.length; i++) {


        box.innerHTML +=

        "<div class='card'>" +

        "<h3>" + saved[i].name + "</h3>" +

        "<p>" + saved[i].country + "</p>" +

        "<p>" + saved[i].level + "</p>" +

        "</div>";

    }

}




// Eligibility checker

function checkScholarship() {


    var cgpa =
    document.getElementById("studentCGPA").value;


    var answer =
    document.getElementById("answer");



    if(cgpa >= 3.5) {

        answer.innerHTML =
        "You may be eligible for different scholarship opportunities.";

    }

    else {

        answer.innerHTML =
        "Try to improve your CGPA for more scholarship options.";

    }

}




// Dark mode

function darkMode() {

    document.body.classList.toggle("dark");

}




// Run functions when website opens

showScholarships();

showSaved();