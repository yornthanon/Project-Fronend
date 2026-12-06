const students = [
  {
    name: "Yorn Thanon",
    age: 18,
    email: "yornthanon@gmail.com",
    phone: "0714493721",
    address: "Phnom Penh",
    dob: "2007-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 14,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 19,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 19,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 19,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 19,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 19,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 19,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 19,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 19,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 19,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
  {
    name: "Mony Sovanchout",
    age: 19,
    email: "monysovanchout@gmail.com",
    phone: "071448594",
    address: "Phnom Penh",
    dob: "2002-01-13",
    gender: "Male",
    major: "Computer Science",
    year: 3,
  },
];

const form = document.getElementById("studentForm");
const tbody = document.getElementById("tableBody");
let selectedIndex = null;

function showError(id, message) {
  document.getElementById(id + "Error").textContent = message;
  const input = document.getElementById(id);
  if (input) input.classList.toggle("invalid", message !== "");
}

function validate() {
  let ok = true;
  const fields = {
    name: "Please fill out your full name.",
    age: "Please fill out your age.",
    email: "Please fill out your email.",
    phone: "Please fill out your phone number.",
    address: "Please fill out your address.",
    dob: "Please fill out your date of birth.",
    year: "Please fill out your year.",
  };

  for (const id in fields) {
    const empty = document.getElementById(id).value.trim() === "";
    showError(id, empty ? fields[id] : "");
    if (empty) ok = false;
  }

  if (!document.querySelector('input[name="gender"]:checked')) {
    showError("gender", "Please select your gender.");
    ok = false;
  } else {
    showError("gender", "");
  }

  const ageValue = document.getElementById("age").value;
  if (ageValue !== "" && (Number(ageValue) < 1 || Number(ageValue) > 100)) {
    showError("age", "Age must be 1-100.");
    ok = false;
  }

  return ok;
}

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

function resetForm() {
  form.reset();
  selectedIndex = null;
  submitBtn.textContent = "Submit";
  cancelBtn.style.display = "none";
  ["name", "age", "email", "phone", "address", "dob", "gender", "year"].forEach(
    (id) => showError(id, "")
  );
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!validate()) return;

  const name = document.getElementById("name").value;

  const data = {
    name: name,
    age: Number(document.getElementById("age").value),
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    address: document.getElementById("address").value,
    dob: document.getElementById("dob").value,
    gender: document.querySelector('input[name="gender"]:checked').value,
    major: document.getElementById("major").value,
    year: Number(document.getElementById("year").value),
  };

  if (selectedIndex === null) {
    students.push(data);
    alert("Student " + name + " added successfully!");
  } else {
    students[selectedIndex] = data;
    alert("Student " + name + " updated successfully!");
  }

  render();
  resetForm();
});

cancelBtn.addEventListener("click", resetForm);

function deleteStudent(index) {
  const name = students[index].name;
  if (!confirm("Delete " + name + "?")) return;

  students.splice(index, 1);

  // if deleting the student being edited, clear the form
  if (selectedIndex === index) {
    resetForm();
  } else if (selectedIndex !== null && selectedIndex > index) {
    selectedIndex--;
  }

  render();
}

function render() {
  tbody.innerHTML = "";
  students.forEach((s, i) => {
    const row = document.createElement("tr");
    row.style.cursor = "pointer";
    row.addEventListener("click", () => selectStudent(i));

    [i + 1, s.name, s.age, s.email, s.phone, s.address, s.dob, s.gender, s.major, s.year]
      .forEach((value) => {
        const td = document.createElement("td");
        td.textContent = value;
        row.appendChild(td);
      });

    // delete button
    const td = document.createElement("td");
    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.className = "delete-btn";
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // don't trigger row select
      deleteStudent(i);
    });
    td.appendChild(btn);
    row.appendChild(td);

    tbody.appendChild(row);
  });
}

function selectStudent(index) {
  const student = students[index];
  selectedIndex = index;

  document.getElementById("name").value = student.name;
  document.getElementById("age").value = student.age;
  document.getElementById("email").value = student.email;
  document.getElementById("phone").value = student.phone;
  document.getElementById("address").value = student.address;
  document.getElementById("dob").value = student.dob;
  document.querySelector(
    `input[name="gender"][value="${student.gender}"]`
  ).checked = true;
  document.getElementById("major").value = student.major;
  document.getElementById("year").value = student.year;

  ["name", "age", "email", "phone", "address", "dob", "gender", "year"].forEach(
    (id) => showError(id, "")
  );

  submitBtn.textContent = "Update";
  cancelBtn.style.display = "inline-block";
}

render();