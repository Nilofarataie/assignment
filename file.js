    let form = document.getElementById("userForm");
    let nameInput = document.getElementById("name");
    let codeInput = document.getElementById("code");
    let unitsInput = document.getElementById("units");
    let categInput = document.getElementById("categ");
    let priceInput = document.getElementById("price")
    let saveBtn = document.getElementById("saveBtn");
    let message = document.getElementById("message");
    let userList = document.getElementById("userList");
   
     window.addEventListener("load", function() {
    let video = document.getElementById("video");
    if (video) {
        video.addEventListener("play", () => {
            video.playbackRate = 0.2; 
        });
        video.play(); }; });




    let users = [];

    // Load saved data from localStorage
    let savedUsers = localStorage.getItem("users");

    if (savedUsers) {
      users = JSON.parse(savedUsers);
      displayUsers();
    }

    // Enable button only when all inputs are filled
    nameInput.addEventListener("input", checkForm);
    codeInput.addEventListener("input", checkForm);
    unitsInput.addEventListener("input", checkForm);
    categInput.addEventListener("input", checkForm);
    priceInput.addEventListener("input", checkForm);


    function checkForm() {
      if (nameInput.value && codeInput.value && unitsInput.value && categInput.value
         && priceInput.value
      ) {
        saveBtn.disabled = false;
      } else {
        saveBtn.disabled = true;
      }
    }

    // Handle form submission
    form.addEventListener("submit", function(event) {

      event.preventDefault();

      let name = nameInput.value;
      let code = codeInput.value;
      let units = unitsInput.value;
      let categ = categInput.value;
      let price = priceInput.value;

      users.push({
        name: name,
        code: code,
        units: units,
        categ: categ,
        price: price,
      });

      localStorage.setItem("users", JSON.stringify(users));

      displayUsers();

      message.innerText = "Information is saved successfully";

      nameInput.value = "";
      codeInput.value = "";
      unitsInput.value = "";
      categInput.value = "";
      priceInput.value = "";

      saveBtn.disabled = true;

    });

    // Display users on page
    function displayUsers() {

      userList.innerHTML = "";

      users.forEach(function(user) {

        userList.innerHTML += `
          <li>
           Name: ${user.name} — ID code: ${user.code}
            — Quantity: ${user.units} — Category: ${user.categ}
             —Price: ${user.price}
          </li>
        `;

      });

    }