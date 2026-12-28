
// بيانات موظفي الأمن العام
const employees = [
  {
    name: "سلمان اليامي",
    rank: "رقيب",
    department: "الإدارة العامة",
    number: "1001"
  },
  {
    name: "اسم الموظف الثاني",
    rank: "عريف",
    department: "الإدارة الميدانية",
    number: "1002"
  }
];

// الإدارات
const departments = [
  "الإدارة العامة",
  "إدارة العمليات",
  "إدارة الشؤون الإدارية",
  "إدارة التدريب والتطوير",
  "إدارة الإعلام الأمني"
];

// القرارات
const decisions = [
  {
    title: "قرار إداري تجريبي",
    number: "001",
    date: "2026/12/28",
    description: "هذا نموذج تجريبي لعرض القرارات الإدارية."
  }
];

// التعاميم
const circulars = [
  {
    title: "تعميم إداري تجريبي",
    number: "001",
    date: "2026/12/28",
    description: "هذا نموذج تجريبي لعرض التعاميم الرسمية."
  }
];

function renderEmployees(list = employees) {
  const container = document.getElementById("employeesList");

  if (!list.length) {
    container.innerHTML = '<div class="empty">لا توجد نتائج مطابقة.</div>';
    return;
  }

  container.innerHTML = list.map(person => `
    <article class="person-card">
      <span class="rank">${person.rank}</span>
      <h3>${escapeHTML(person.name)}</h3>
      <p>الرقم الوظيفي: ${escapeHTML(person.number)}</p>
      <p>الإدارة: ${escapeHTML(person.department)}</p>
    </article>
  `).join("");
}

function searchEmployees() {
  const query = document.getElementById("employeeSearch").value.trim();
  const results = employees.filter(person =>
    [person.name, person.rank, person.department, person.number]
      .some(value => value.includes(query))
  );

  renderEmployees(results);
}

function renderDepartments() {
  document.getElementById("departmentsList").innerHTML =
    departments.map((name, index) => `
      <article class="info-card">
        <span>0${index + 1}</span>
        <h3>${escapeHTML(name)}</h3>
        <p>إحدى الإدارات التابعة لقطاع الأمن العام.</p>
      </article>
    `).join("");
}

function renderRecords(items, containerId) {
  const container = document.getElementById(containerId);

  if (!items.length) {
    container.innerHTML = '<div class="empty">لا توجد سجلات حالياً.</div>';
    return;
  }

  container.innerHTML = items.map(item => `
    <article class="record">
      <small>رقم ${escapeHTML(item.number)} | ${escapeHTML(item.date)}</small>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
    </article>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function toggleMenu() {
  document.getElementById("nav").classList.toggle("show");
}

document.getElementById("employeeCount").textContent = employees.length;
document.getElementById("departmentCount").textContent = departments.length;
document.getElementById("decisionCount").textContent = decisions.length;
document.getElementById("circularCount").textContent = circulars.length;
document.getElementById("year").textContent = new Date().getFullYear();

renderEmployees();
renderDepartments();
renderRecords(decisions, "decisionsList");
renderRecords(circulars, "circularsList");

