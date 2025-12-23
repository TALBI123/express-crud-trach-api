const addUserBtn = document.querySelector(".container .content > .add-user");
const homeBtn = document.querySelector(".container .content > .home");
const modifyProfile = document.querySelector(".modify-profile ");
const profieSection = document.querySelector(".view-profile");
const sectionTable = document.querySelector(".main");
const Alert = document.querySelector(".alert");
const emailUp = document.querySelector("#email-update");
const lastnameUp = document.querySelector("#last-name-update");
const firstnameUP = document.querySelector("#first-name-update");
const updateGender = document.querySelector(".country.update");
const updateCountry = document.querySelector(".gender.update");
const countrys = ["morocco", "egypt", "usa", "Algeria"];
const base_url = "https://api-add-users.onrender.com/api/v1/users";
let isNotInHome = false;
const success = "#28a745";
let inputs = {
  firstName: "",
  lastName: "",
  email: "",
  gender: "",
  country: "",
};
// GET Users
const tableHead = () => {
  return `   <tr>
            <th>id</th>
            <th>FullName</th>
            <th>Gender</th>
            <th>Country</th>
            <th>Last updated</th>
            <th>Action</th>
          </tr>`;
};
const getUsers = async (page = 1, limit = 4, indexBtnPage = 0) => {
  const mainObj = document.querySelector(".main");
  try {
    const resp = await fetch(`${base_url}?limit=${limit}&page=${page}`);
    const json = await resp.json();
    console.log(json)
    mainObj.innerHTML = `
      <table class="users"> ${tableHead()} </table>
        <div class="btns-pages">
        <div class="btn-page is-not-number ${
          indexBtnPage == 0 ? "end" : ""
        } prv center"><i class="fa-solid fa-angle-left"></i></div>
        ${Array.from(
          { length: json.lastPage },
          (_, index) =>
            `<div class="btn-page ${
              index == indexBtnPage ? "clicked-btn" : ""
            } center">${index + 1}</div>`
        ).join("")}
        <div class="btn-page is-not-number ${
          indexBtnPage == 3 ? "end" : ""
        } next center"><i class="fa-solid fa-angle-right"></i></div>
         </div>
    `;
    const arrBtns = [...document.querySelector(".btns-pages").children];
    const next = document.querySelector(".next");
    const prv = document.querySelector(".prv");
    arrBtns.forEach((btn, index) => {
      btn.addEventListener("click", () => {
        if (btn.classList.contains("is-not-number")) return;
        document.querySelector(".clicked-btn").classList.remove("clicked-btn");
        getUsers(btn.textContent, 4, index - 1);
      });
    });
    next.addEventListener("click", () => {
      const btnPage = document.querySelector(".clicked-btn");
      const nextBtn = btnPage.nextElementSibling;
      if (nextBtn.classList.contains("is-not-number")) return;
      btnPage.classList.remove("clicked-btn");
      getUsers(+btnPage.textContent + 1, 4, btnPage.textContent);
    });
    prv.addEventListener("click", () => {
      const btnPage = document.querySelector(".clicked-btn");
      const prvBtn = btnPage.previousElementSibling;
      if (prvBtn.classList.contains("is-not-number")) return;
      btnPage.classList.remove("clicked-btn");
      getUsers(+btnPage.textContent - 1, 4, +btnPage.textContent - 2);
    });
    json.data.forEach((data) => {
      document.querySelector("table.users").innerHTML += `
        <tr>
                <td class="center">${data.id}</td>
                <td class="center">${data.lastName + " " + data.firstName}</td>
                <td class="center">${data.gender}</td>
                <td class="center">${data.country}</td>
                <td class="center">${data.createdAt}</td>
                <td class="action center">
                  <div class="btns">
                    <div class="btn-show center" data-value="${
                      data._id
                    }" style="--clr: #6A9C89">
                      <i class="fa-solid fa-eye"></i>
                    </div>
                    <div class="btn-edit center" data-value="${
                      data._id
                    }" style="--clr: #4070f4">
                      <i class="fa-solid fa-pen-to-square"></i>
                    </div>
                    <div class="btn-delete center" data-value="${
                      data._id
                    }" style="--clr: tomato">
                      <i class="fa-solid fa-trash"></i>
                    </div>
                  </div>
                </td>
              </tr>
        `;
    });
    document.querySelectorAll(".btn-show").forEach((elm) => {
      elm.addEventListener("click", async () => {
        isNotInHome = true;
        const id = elm.getAttribute("data-value");
        const resp = await fetch(`${base_url}/${id}`);
        const json = await resp.json();
        const fullName = json.lastName + " " + json.firstName;
        profieSection.innerHTML = `
            <div class="container-user">
                <h1><div class="return center">
                <i class="fa-solid fa-square-caret-left"></i>
                </div><span class="name">${fullName} </span></h1>
                <h3>id : <span>${json._id}</span></h3>
          </div>
          <table class="user">
              <tr><td>First Name</td><td>${json.firstName}</td></tr>
              <tr><td>Last Name</td><td>${json.lastName}</td></tr>
              <tr><td>email</td><td>${json.email}</td></tr>
              <tr><td>Gender</td><td>${json.gender}</td></tr>
              <tr><td>Country</td><td>${json.country}</td></tr>
              <tr><td>Last update</td><td>${json.updatedAt}</td></tr>
          </table>
        `;
        removeSmothly(mainObj, profieSection);
        document.querySelector(".return").addEventListener("click", () => {
          removeSmothly(profieSection, mainObj);
          isNotInHome = false;
        });
      });
    });
    document.querySelectorAll(".btn-edit").forEach((editBtn) => {
      editBtn.addEventListener("click", async () => {
        const id = editBtn.getAttribute("data-value");
        const resp = await fetch(`${base_url}/${id}`);
        const json = await resp.json();
        removeSmothly(sectionTable, modifyProfile);
        addOptions(document.querySelector(".country.update"));
        inputs = {
          firstName: json.firstName,
          lastName: json.lastName,
          email: json.email,
          gender: json.gender,
          country: json.country,
        };
        emailUp.value = json.email;
        firstnameUP.value = json.firstName;
        lastnameUp.value = json.lastName;
        updateGender.value = json.gender;
        updateCountry.value = json.country;
        document
          .querySelector(".btn-update")
          .addEventListener("click", async () => {
            inputs.email = emailUp.value;
            inputs.firstName = firstnameUP.value;
            inputs.lastName = lastnameUp.value;
            const options = {
              method: "PUT",
              headers: {
                "Content-type": "application/json",
              },
              body: JSON.stringify(inputs),
            };
            const resp = await fetch(`${base_url}/${id}`, options);
            const json = await resp.json();
            creatAlert("Update user successefully", success);
          });
      });
    });
    document.querySelectorAll(".btn-delete").forEach((btn) => {
      btn.addEventListener("click", () => {});
    });
  } catch (error) {
    mainObj.innerHTML = '<h1 class="no-data">No Data Found</h1>';
  }
};
//remove smothly
const removeSmothly = (obj1, obj2) => {
  obj1.classList.add("show-smothly");
  setTimeout(() => {
    obj1.classList.add("disabled");
    if (obj2.classList.contains("show-smothly"))
      obj2.classList.remove("show-smothly");
    obj2.classList.remove("disabled");
  }, 700);
};
// select options
const selectOptions = (e) => {
  const key = e.target.classList[0];
  inputs[key] = e.target.value;
  console.log(inputs);
};
// creat alert
const creatAlert = (message, color) => {
  Alert.textContent = message;
  Alert.style.setProperty("--clr", `${color}`);
  Alert.classList.add("show-smothly");
  setTimeout(() => {
    Alert.classList.remove("show-smothly");
  }, 3500);
};
//add all country options in select
const addOptions = (obj) => {
  countrys.forEach((country) => {
    obj.innerHTML += `<option value="${country}" >${country}</option>`;
  });
};
[homeBtn, addUserBtn].forEach((section) => {
  section.addEventListener("click", () => {
    if (isNotInHome) return;
    document.querySelector(".clicked").classList.remove("clicked");
    section.classList.add("clicked");
  });
});
const sectionAddUser = document.querySelector(".add-users-inputs");
const optionCoutrys = document.querySelector("select.country");
const optionGenders = document.querySelector("select.gender");
homeBtn.addEventListener("click", () => {
  if (isNotInHome) return;
  removeSmothly(sectionAddUser, sectionTable);
  getUsers();
});
addUserBtn.addEventListener("click", () => {
  if (isNotInHome) return;
  removeSmothly(sectionTable, sectionAddUser);
});
addOptions(optionCoutrys);
document.querySelector(".btn-submit").addEventListener("click", async () => {
  inputs.firstName = document.getElementById("first-name").value;
  inputs.lastName = document.getElementById("last-name").value;
  inputs.email = document.getElementById("email").value;
  let isValid = true;
  for (let key in inputs) {
    document.querySelector(`p.${key}`).textContent =
      inputs[key] === "" ? `please choose the ${key}` : "";
    if (inputs[key] === "") isValid = false;
  }
  if (!isValid) return;
  const resp = await fetch(base_url, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(inputs),
  });
  const json = await resp.json();
  if (json.message) creatAlert(json.message, "tomato");
  else creatAlert("The user Are added Successfully", success);
});
getUsers();
optionCoutrys.addEventListener("change", selectOptions);
optionGenders.addEventListener("change", selectOptions);
// document.querySelector('.')
// ---------- update user ----------
updateGender.addEventListener("change", selectOptions);
updateCountry.addEventListener("change", selectOptions);
document.querySelector(".return-update").addEventListener("click", () => {
  removeSmothly(modifyProfile, sectionTable);
});