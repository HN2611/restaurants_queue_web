const selectedQueue =
JSON.parse(
  localStorage.getItem(
    "selectedQueue"
  )
);

if (selectedQueue) {

  document.getElementById(
    "detailQueueCode"
  ).innerText =
  selectedQueue.queueCode;

  document.getElementById(
    "detailGuests"
  ).innerText =
  selectedQueue.guests;

  document.getElementById(
    "detailWait"
  ).innerText =
  selectedQueue.wait;

  document.getElementById(
    "detailStatus"
  ).innerText =
  selectedQueue.status;

}

document.getElementById(
  "cancelDetailBtn"
).addEventListener("click", () => {

  window.location.href =
  "./staff-dashboard.html";

});

document.getElementById(
  "chooseTableBtn"
).addEventListener("click", () => {

  window.location.href =
"./table-management.html";

});