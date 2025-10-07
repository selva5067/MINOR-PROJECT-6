// Constructor for user details
function Detail(name, email, number, type) {
    this.name = name;
    this.email = email;
    this.number = number;
    this.type = type;
}

// Display class with methods
function Display() {}

Display.prototype.validate = function(detail) {
    if (detail.name.length < 2 || detail.email.length < 4 || detail.number.length < 10) {
        return false;
    } else {
        return true;
    }
};

Display.prototype.clear = function() {
    let detailForm = document.getElementById('Registration-form');
    detailForm.reset();
};

Display.prototype.add = function(detail) {
    let tableBody = document.getElementById("tbody");
    let uiList = `<tr>
        <td>${detail.name}</td>
        <td>${detail.email}</td>
        <td>${detail.number}</td>
        <td>${detail.type}</td>
    </tr>`;
    tableBody.innerHTML += uiList;
};

Display.prototype.show = function(type, displayMessage) {
    let message = document.getElementById('showdetails');
    message.innerHTML = `<div class="alert alert-${type}" role="alert">
        ${displayMessage}</div>`;
    setTimeout(function() {
        message.innerHTML = '';
    }, 3000);
};

// Form submission handler
let detailForm = document.getElementById('Registration-form');
detailForm.addEventListener('submit', function(e) {
    e.preventDefault();

    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let number = document.getElementById('number').value;

    let male = document.getElementById('male');
    let female = document.getElementById('female');
    let gender = male.checked ? male.value : (female.checked ? female.value : '');

    let data = new Detail(name, email, number, gender);
    let display = new Display();

    if (display.validate(data)) {
        display.add(data);
        display.clear();
        display.show('success', 'Details added successfully!');
    } else {
        display.show('danger', 'Please enter valid details.');
        display.clear();
    }
});
