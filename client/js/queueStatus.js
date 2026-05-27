const data = JSON.parse(
  localStorage.getItem("queueData")
);

document.getElementById("queueCode").innerText =
  data.queueCode;

document.getElementById("popupQueueCode").innerText =
  data.queueCode;

document.getElementById("groupsAhead").innerText =
  data.queueLength;

document.getElementById("statusWaitTime").innerText =
  data.waitTime;

function updateNowServing() {

  const latestNowServing =
  localStorage.getItem(
    "nowServing"
  );

  if (latestNowServing) {

    document.getElementById(
      "nowServing"
    ).innerText =
    latestNowServing;

  }

}

function updateQueueStatus() {

  const allQueues =
  JSON.parse(
    localStorage.getItem(
      "allQueues"
    )
  ) || [];

  const currentIndex =
  allQueues.findIndex((queue) => {

    return (
      queue.queueCode ===
      data.queueCode
    );

  });

  let groupsAhead = currentIndex;

  if (groupsAhead < 0) {

    groupsAhead = 0;

  }

  document.getElementById(
    "groupsAhead"
  ).innerText =
  groupsAhead;

  const totalGroups =
  allQueues.length;

  let progress = 0;

  if (totalGroups > 0) {

    progress =
    (
      (totalGroups - groupsAhead)
      / totalGroups
    ) * 100;

  }

  document.getElementById(
    "progressFill"
  ).style.width =
  `${progress}%`;

  document.getElementById(
    "progressPercent"
  ).innerText =
  `${Math.floor(progress)}%`;

}

updateQueueStatus();

setInterval(() => {

  updateQueueStatus();

  updateNowServing();

}, 1000);

const cancelBtn =
  document.getElementById("cancelBtn");

const popup =
  document.getElementById("cancelPopup");

const keepWaitingBtn =
  document.getElementById("keepWaitingBtn");

cancelBtn.addEventListener("click", () => {

  popup.classList.remove("hidden");

});

keepWaitingBtn.addEventListener("click", () => {

  popup.classList.add("hidden");

});

document.getElementById(
  "confirmCancelBtn"
).addEventListener("click", () => {

  localStorage.removeItem("queueData");

  window.location.href = "./join-queue.html";

});

document.getElementById(
  "refreshBtn"
).addEventListener("click", () => {

  location.reload();

});
function checkCustomerNotification() {

  const trigger =
  localStorage.getItem(
    "notificationTrigger"
  );

  const notificationData =
  JSON.parse(
    localStorage.getItem(
      "customerNotification"
    )
  );

  if (
    trigger === "true" &&
    notificationData &&
    notificationData.queueCode ===
    data.queueCode
  ) {

    localStorage.removeItem(
      "notificationTrigger"
    );

    window.location.href =
    "./table-ready-soon.html";

  }

}

setInterval(
  checkCustomerNotification,
  1000
);