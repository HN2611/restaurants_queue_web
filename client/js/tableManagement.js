const selectedQueue =
JSON.parse(
  localStorage.getItem(
    "selectedQueue"
  )
);

const tables = [

  {
    table: "T01",
    capacity: 2,
    status: "Occupied",
    customerStatus: "-"
  },

  {
    table: "T02",
    capacity: 4,
    status: "Available",
    customerStatus: "-"
  },

  {
    table: "T03",
    capacity: 6,
    status: "Cleaning",
    customerStatus: "-"
  }

];

const body =
document.getElementById(
  "managementTableBody"
);

let selectedTable = tables[1];

function renderTable() {

  body.innerHTML = "";

  tables.forEach((table) => {

    const row =
    document.createElement("tr");

    row.innerHTML = `

      <td>${table.table}</td>

      <td>${table.capacity} People</td>

      <td>${table.status}</td>

      <td>${table.customerStatus}</td>

    `;

    row.addEventListener("click", () => {

  document
    .querySelectorAll("tr")
    .forEach((r) => {

      r.classList.remove(
        "selected-row"
      );

    });

  row.classList.add(
    "selected-row"
  );

  selectedTable = table;

  document.getElementById(
    "selectedManagementTable"
  ).innerText =
  table.table;

});

    body.appendChild(row);

  });

}

renderTable();

if (selectedQueue) {

  document.getElementById(
    "assignedQueue"
  ).innerText =
  selectedQueue.queueCode;

}

const statusPopup =
document.getElementById(
  "statusPopup"
);

document.getElementById(
  "updateStatusBtn"
).addEventListener("click", () => {

  statusPopup.classList.remove(
    "hidden"
  );

});

document.getElementById(
  "confirmStatusBtn"
).addEventListener("click", () => {

  const status =
  document.getElementById(
    "statusSelect"
  ).value;

  selectedTable.customerStatus =
  `${selectedQueue.queueCode}
  - ${status}`;

const allQueues =
JSON.parse(
  localStorage.getItem(
    "allQueues"
  )
) || [];

const updatedQueues =
allQueues.map((queue) => {

  if (
    queue.queueCode ===
    selectedQueue.queueCode
  ) {

    let waitTime = "15 mins";

    if (status === "Far Turn") {

      waitTime = "30 mins";

    }
    else if (
      status === "Near Turn"
    ) {

      waitTime = "<2 mins";

    }

    return {

      ...queue,

      status,

      wait: waitTime

    };

  }

  return queue;

});

localStorage.setItem(
  "allQueues",
  JSON.stringify(updatedQueues)
);

  renderTable();

  statusPopup.classList.add(
    "hidden"
  );

});

const callPopup =
document.getElementById(
  "callPopup"
);

document.getElementById(
  "callCustomerBtn"
).addEventListener("click", () => {

  document.getElementById(
    "callQueueCode"
  ).innerText =
  selectedQueue.queueCode;

  callPopup.classList.remove(
    "hidden"
  );

});

document.getElementById(
  "cancelCallBtn"
).addEventListener("click", () => {

  callPopup.classList.add(
    "hidden"
  );

});

document.getElementById(
  "sendNotificationBtn"
).addEventListener("click", () => {

  alert(
    "Notification Sent Successfully"
  );

  localStorage.setItem(
    "customerNotification",
    JSON.stringify({

      queueCode:
      selectedQueue.queueCode,

      notes:
      "Please Come To The Restaurant",

      status:
      "Near Turn"

    })
  );

  localStorage.setItem(
  "notificationTrigger",
  "true"
);

  window.location.href =
  "./staff-dashboard.html";

});