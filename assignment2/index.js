let form = document.getElementById("contactForm");
let output = document.getElementById("output");


window.onload = function() {
    localStorage.removeItem("contacts");

    showData();
}

form.onsubmit = function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById('phone').value;
    let message = document.getElementById("message").value;
    let contacts = JSON.parse(localStorage.getItem("contacts"));

      
    if (contacts == null) {
        contacts = [];
    }
    contacts.push({
        name: name,
        email: email,
        phone:phone,
        message: message
    });
    localStorage.setItem("contacts", JSON.stringify(contacts));
    form.reset();
    showData();
}

function showData() {
    let contacts = JSON.parse(localStorage.getItem("contacts"));
    if (contacts == null || contacts.length == 0) {
        output.innerHTML = "No contact submissions yet.";
        return;
    }

    let html = "<h3>Contact Submissions</h3><ul>";
    contacts.forEach((c, index) => {
        html += `
            <li>
                <strong><label>Email: </label></strong>${c.name}<br>
                <strong><label>Email: </label></strong>${c.email})<br>
               <strong><label> Phone: </label></strong>${c.phone}<br>
                <strong><label>Message: </label></strong> ${c.message}
            </li>
        `;
    });

    output.innerHTML = html;
   
}
