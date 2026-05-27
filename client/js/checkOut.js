const tables = [

  {
    tableCode: "T01",
    capacity: 2,
    status: "Occupied"
  },

  {
    tableCode: "T02",
    capacity: 4,
    status: "Available"
  },

  {
    tableCode: "T03",
    capacity: 6,
    status: "Occupied"
  }

];

const selectedQueueCheckout =
JSON.parse(
  localStorage.getItem(
    "selectedQueue"
  )
);

const tableBody =
document.getElementById(
  "tableManagementBody"
);

let selectedTable = tables[1];

function renderTables() {

  tableBody.innerHTML = "";

  tables.forEach((table) => {

    const row =
    document.createElement("tr");

    row.innerHTML = `

      <td>${table.tableCode}</td>

      <td>${table.capacity} People</td>

      <td>${table.status}</td>

    `;

 row.classList.add(
  "readonly-row"
);

    tableBody.appendChild(row);

  });

}

renderTables();

if (selectedQueueCheckout) {

  document.getElementById(
    "selectedCustomer"
  ).innerText =
  selectedQueueCheckout.queueCode;

}

document.getElementById(
  "cancelCheckoutBtn"
).addEventListener("click", () => {

  window.location.href =
  "./staff-dashboard.html";

});

document.getElementById(
  "confirmCheckoutBtn"
).addEventListener("click", () => {

  /*
    UPDATE HISTORY
  */

  const history =
  JSON.parse(
    localStorage.getItem(
      "queueHistory"
    )
  ) || [];

  const updatedHistory =
  history.map((item) => {

    if (
      item.no ===
      selectedQueueCheckout.queueCode
    ) {

      return {

        ...item,

        checkOut:
        new Date()
        .toLocaleTimeString(),

        status:
        "Complete"

      };

    }

    return item;

  });

  localStorage.setItem(
    "queueHistory",
    JSON.stringify(updatedHistory)
  );

  /*
    REMOVE CUSTOMER
    FROM WAITING QUEUE
  */

  const allQueues =
  JSON.parse(
    localStorage.getItem(
      "allQueues"
    )
  ) || [];

  const updatedQueues =
  allQueues.filter((queue) => {

    return (
      queue.queueCode !==
      selectedQueueCheckout.queueCode
    );

  });

  localStorage.setItem(
    "allQueues",
    JSON.stringify(updatedQueues)
  );

  alert(
    "Checkout Confirmed"
  );

  window.location.href =
  "./staff-dashboard.html";

});