
function updateNowServing() {

  const latestNowServing =
  localStorage.getItem(
    "nowServing"
  );

  if (latestNowServing) {

    document.getElementById(
      "nowServingCode"
    ).innerText =
    latestNowServing;

  }

}
const queueData =
JSON.parse(
  localStorage.getItem(
    "allQueues"
  )
) || [];

const tableBody =
document.getElementById(
  "queueTableBody"
);

let selectedQueue = null;

function renderQueueTable() {

  tableBody.innerHTML = "";

  queueData.forEach((queue) => {

    const row =
    document.createElement("tr");

    /*
      KEEP HIGHLIGHT
    */

    if (
      selectedQueue &&
      selectedQueue.queueCode ===
      queue.queueCode
    ) {

      row.classList.add(
        "selected-row"
      );

    }

    row.innerHTML = `

      <td>${queue.queueCode}</td>

      <td>${queue.guests}</td>

      <td>${queue.wait}</td>

      <td>${queue.status}</td>

    `;

    row.addEventListener("click", () => {

      selectedQueue = queue;

      renderQueueTable();

    });

    tableBody.appendChild(row);

  });

}

renderQueueTable();

document.getElementById(
  "chooseGuestBtn"
).addEventListener("click", () => {

  localStorage.setItem(
    "selectedQueue",
    JSON.stringify(selectedQueue)
  );

  window.location.href =
  "./queue-detail.html";

});

document.getElementById(
  "checkOutBtn"
).addEventListener("click", () => {

  localStorage.setItem(
    "selectedQueue",
    JSON.stringify(selectedQueue)
  );

  window.location.href =
  "./check-out.html";

});

document.getElementById(
  "historyBtn"
).addEventListener("click", () => {

  window.location.href =
  "./queue-history.html";

});

document.getElementById(
  "refreshBtn"
).addEventListener("click", () => {

  location.reload();

});

const popup =
document.getElementById(
  "skipPopup"
);

document.getElementById(
  "skipGuestBtn"
).addEventListener("click", () => {

  document.getElementById(
    "skipQueueCode"
  ).innerText =
  selectedQueue.queueCode;

  popup.classList.remove(
    "hidden"
  );

});

document.getElementById(
  "noSkipBtn"
).addEventListener("click", () => {

  popup.classList.add(
    "hidden"
  );

});

document.getElementById(
  "yesSkipBtn"
).addEventListener("click", () => {

  const updatedQueues =
  queueData.filter((queue) => {

    return (
      queue.queueCode !==
      selectedQueue.queueCode
    );

  });

  localStorage.setItem(
    "allQueues",
    JSON.stringify(updatedQueues)
  );

  /*
    HISTORY
  */

  const history =
  JSON.parse(
    localStorage.getItem(
      "queueHistory"
    )
  ) || [];

  history.push({

    no:
    selectedQueue.queueCode,

    guests:
    selectedQueue.guests,

    checkIn: "-",

    checkOut: "-",

    status: "Cancelled"

  });

  localStorage.setItem(
    "queueHistory",
    JSON.stringify(history)
  );

  popup.classList.add(
    "hidden"
  );

  location.reload();

});
function refreshDashboardQueue() {

  const latestQueues =
  JSON.parse(
    localStorage.getItem(
      "allQueues"
    )
  ) || [];

  queueData.length = 0;

  latestQueues.forEach((queue) => {

    queueData.push(queue);

  });

  renderQueueTable();

  /*
    TOTAL WAITING GROUPS
  */

  document.getElementById(
    "waitingGroups"
  ).innerText =
  queueData.length;


}

refreshDashboardQueue();
const latestNowServing =
localStorage.getItem(
  "nowServing"
);

if (latestNowServing) {

  document.getElementById(
    "nowServingCode"
  ).innerText =
  latestNowServing;

}
updateNowServing();

setInterval(() => {

  refreshDashboardQueue();

  updateNowServing();

}, 1000);