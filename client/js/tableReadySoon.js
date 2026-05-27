const notificationData =
JSON.parse(
  localStorage.getItem(
    "customerNotification"
  )
);

if (notificationData) {

  document.getElementById(
    "soonQueueCode"
  ).innerText =
  notificationData.queueCode;

  document.getElementById(
    "staffNotes"
  ).innerText =
  notificationData.notes;

}

document.getElementById(
  "onTheWayBtn"
).addEventListener("click", () => {

  window.location.href =
  "./table-is-ready.html";

});