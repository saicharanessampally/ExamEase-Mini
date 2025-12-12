let subjects = [];
let sessions = [];

function refreshDropdown() {
  const sel = document.getElementById("subjectSelect");
  sel.innerHTML = subjects.map(s => `<option value="${s}">${s}</option>`).join("");
}

function renderLists() {
  document.getElementById("subjectList").innerHTML =
    subjects.map(s => `<li>${s}</li>`).join("");

  document.getElementById("sessionList").innerHTML =
    sessions.map(s => `<li>${s.subject} – ${s.time}</li>`).join("");
}

function addSubject() {
  const name = document.getElementById("subName").value;
  if (!name) return;
  subjects.push(name);
  refreshDropdown();
  renderLists();
  document.getElementById("subName").value = "";
  document.getElementById("subExam").value = "";
}

function addSession() {
  const subject = document.getElementById("subjectSelect").value;
  const time = document.getElementById("sessionTime").value;
  if (!subject || !time) return;
  sessions.push({ subject, time });
  renderLists();
  document.getElementById("sessionTime").value = "";
}

refreshDropdown();
renderLists();
