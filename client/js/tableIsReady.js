const notificationInfo =
JSON.parse(
  localStorage.getItem(
    "customerNotification"
  )
);

if (notificationInfo) {

  document.getElementById(
    "readyQueueCode"
  ).innerText =
  notificationInfo.queueCode;

}

document.getElementById(
  "moreTimeBtn"
).addEventListener("click", () => {

  window.location.href =
  "./table-ready-soon.html";

});

document.getElementById(
  "checkInBtn"
).addEventListener("click", () => {
localStorage.setItem(
  "nowServing",
  notificationInfo.queueCode
);

  const history =
  JSON.parse(
    localStorage.getItem(
      "queueHistory"
    )
  ) || [];

  history.push({

    no:
    notificationInfo.queueCode,

    guests: 4,

    checkIn:
    new Date().toLocaleTimeString(),

    checkOut: "-",

    status: "Complete"

  });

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
    notificationInfo.queueCode
  ) {

    return {

      ...queue,

      status: "Check In",

      wait: "0 mins"

    };

  }

  return queue;

});

localStorage.setItem(
  "allQueues",
  JSON.stringify(updatedQueues)
);

  localStorage.setItem(
    "queueHistory",
    JSON.stringify(history)
  );

  window.location.href =
  "./check-in-success.html";

});