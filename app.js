let students = [
  { id: "STU10012", name: "Maheen Jamal", course: "Web and App", email: "maheenjamal@gmail.com", phone: "+92 340 123456", parent: "Faiza Jamal", status: "Active" },
  { id: "STU10013", name: "Muhammad Zubair", course: "AI", email: "mdzubair@gmail.com", phone: "+92 340 123456", parent: "Muhammad Tariq", status: "Active" },
  { id: "STU10011", name: "Muhammad Salman", course: "Graphic Designing", email: "msalman@gmail.com", phone: "+92 340 123456", parent: "Salman Ahmed", status: "Inactive" },
  { id: "STU10014", name: "Ayesha Khan", course: "Web and App", email: "ayesha.khan@school.com", phone: "+92 340 123456", parent: "Kamran Khan", status: "Active" },
  { id: "STU10015", name: "Ahmed Raza", course: "AI", email: "ahmed.raza@school.com", phone: "+92 340 123456", parent: "Raza Ali", status: "Active" },
  { id: "STU10016", name: "Fatima Ali", course: "Graphic Designing", email: "fatima.ali@school.com", phone: "+92 340 123456", parent: "Ali Hassan", status: "Inactive" }
];

const courses = ["Web and App", "Graphic Designing", "AI"];
let editingIndex = null;

const rowsEl = document.getElementById("studentRows");
const searchEl = document.getElementById("topSearch");
const statusEl = document.getElementById("statusFilter");
const courseEl = document.getElementById("courseFilter");
const toastEl = document.getElementById("toast");

const modalEl = document.getElementById("studentModal");
const modalTitleEl = document.getElementById("modalTitle");
const formEl = document.getElementById("studentForm");
const fieldName = document.getElementById("fieldName");
const fieldId = document.getElementById("fieldId");
const fieldCourse = document.getElementById("fieldCourse");
const fieldStatus = document.getElementById("fieldStatus");
const fieldEmail = document.getElementById("fieldEmail");
const fieldPhone = document.getElementById("fieldPhone");
const fieldParent = document.getElementById("fieldParent");

courseEl.innerHTML += courses.map((c) => `<option value="${c}">${c}</option>`).join("");

function initials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

function notify(msg) {
  toastEl.textContent = msg;
}

function openModal(index = null) {
  editingIndex = index;
  if (index === null) {
    modalTitleEl.textContent = "Add Student";
    formEl.reset();
  } else {
    const s = students[index];
    modalTitleEl.textContent = "Edit Student";
    fieldName.value = s.name;
    fieldId.value = s.id;
    fieldCourse.value = s.course;
    fieldStatus.value = s.status;
    fieldEmail.value = s.email;
    fieldPhone.value = s.phone;
    fieldParent.value = s.parent;
  }
  modalEl.hidden = false;
  fieldName.focus();
}

function closeModal() {
  modalEl.hidden = true;
  editingIndex = null;
}

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const status = statusEl.value;
  const course = courseEl.value;

  const visible = students
    .map((s, originalIndex) => ({ ...s, originalIndex }))
    .filter((s) => {
      const matchSearch = !q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
      const matchStatus = status === "All" || s.status === status;
      const matchCourse = course === "All" || s.course === course;
      return matchSearch && matchStatus && matchCourse;
    });

  rowsEl.innerHTML = visible.length
    ? visible
        .map(
          (s, i) => `
            <tr>
              <td data-label="#">${String(i + 1).padStart(2, "0")}</td>
              <td data-label="Student">
                <div class="student-cell">
                  <span class="avatar">${initials(s.name)}</span>
                  <div class="student-meta">
                    <span>${s.name}</span>
                    <div class="row-btns">
                      <button class="mini-btn" type="button" data-action="edit" data-index="${s.originalIndex}">Edit</button>
                      <button class="mini-btn delete" type="button" data-action="delete" data-index="${s.originalIndex}">Delete</button>
                    </div>
                  </div>
                </div>
              </td>
              <td data-label="ID">${s.id}</td>
              <td data-label="Course">${s.course}</td>
              <td data-label="Email">${s.email}</td>
              <td data-label="Phone">${s.phone}</td>
              <td data-label="Parent">${s.parent}</td>
              <td data-label="Status" class="${s.status === "Active" ? "status-active" : "status-inactive"}">${s.status}</td>
            </tr>
          `
        )
        .join("")
    : `<tr><td colspan="8">No students match this filter.</td></tr>`;
}

rowsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const idx = Number(btn.dataset.index);
  if (btn.dataset.action === "edit") {
    openModal(idx);
  } else if (btn.dataset.action === "delete") {
    const removed = students[idx]?.name;
    students = students.filter((_, i) => i !== idx);
    render();
    notify(`Deleted ${removed}.`);
  }
});

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const entry = {
    name: fieldName.value.trim(),
    id: fieldId.value.trim(),
    course: fieldCourse.value,
    status: fieldStatus.value,
    email: fieldEmail.value.trim(),
    phone: fieldPhone.value.trim(),
    parent: fieldParent.value.trim()
  };

  if (editingIndex === null) {
    students.push(entry);
    notify(`Added ${entry.name}.`);
  } else {
    students[editingIndex] = entry;
    notify(`Updated ${entry.name}.`);
  }

  closeModal();
  render();
});

document.getElementById("addStudentBtn").addEventListener("click", () => openModal(null));
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelBtn").addEventListener("click", closeModal);
modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeModal();
});

[searchEl, statusEl, courseEl].forEach((el) => el.addEventListener("input", render));
render();