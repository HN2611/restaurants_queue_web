const historyData =
JSON.parse(
  localStorage.getItem(
    "queueHistory"
  )
) || [];

const historyBody =
document.getElementById(
  "historyTableBody"
);

function renderHistory(data) {

  historyBody.innerHTML = "";

  data.forEach((item) => {

    const row =
    document.createElement("tr");

    row.innerHTML = `

      <td>${item.no}</td>

      <td>${item.guests}</td>

      <td>${item.checkIn}</td>

      <td>${item.checkOut}</td>

      <td>${item.status}</td>

    `;

    historyBody.appendChild(row);

  });

}

renderHistory(historyData);

document.getElementById(
  "searchInput"
).addEventListener("input", (e) => {

  const keyword =
  e.target.value.toLowerCase();

  const filtered =
  historyData.filter((item) => {

    return item.no
    .toLowerCase()
    .includes(keyword);

  });

  renderHistory(filtered);

});

document.getElementById(
  "refreshHistoryBtn"
).addEventListener("click", () => {

  location.reload();

});

document.getElementById(
  "backBtn"
).addEventListener("click", () => {

  window.location.href =
  "./staff-dashboard.html";

});

document.getElementById(
  "exportBtn"
).addEventListener("click", () => {

  alert(
    "Next Step: Export Excel"
  );

});