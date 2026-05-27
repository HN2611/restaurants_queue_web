let peopleCount = 4;

const peopleInput =
  document.getElementById("peopleInput");

const plusBtn =
  document.getElementById("plusBtn");

const minusBtn =
  document.getElementById("minusBtn");

const confirmBtn =
  document.getElementById("confirmBtn");

const errorMessage =
  document.getElementById("errorMessage");

function updateInputValue() {

  peopleInput.value = peopleCount;

}

plusBtn.addEventListener("click", () => {

  if (peopleCount < 50) {

    peopleCount++;

    updateInputValue();

  }

});

minusBtn.addEventListener("click", () => {

  if (peopleCount > 1) {

    peopleCount--;

    updateInputValue();

  }

});

peopleInput.addEventListener("input", () => {

  let value = peopleInput.value.trim();

  /*
    VALIDATION:
    - only integer
    - no decimal
    - no negative
    - no text
    - range 1 -> 50
  */

  const onlyNumbers = /^[0-9]+$/;

  if (!onlyNumbers.test(value)) {

    errorMessage.classList.remove("hidden");

    return;

  }

  const parsedValue = Number(value);

  if (
    parsedValue < 1 ||
    parsedValue > 50
  ) {

    errorMessage.classList.remove("hidden");

    return;

  }

  errorMessage.classList.add("hidden");

  peopleCount = parsedValue;

});

function generateQueueCode(people) {

  let prefix = "A";

  if (people === 2) {

    prefix = "L";

  }
  else if (people === 3) {

    prefix = "T";

  }
  else if (people >= 4) {

    prefix = "F";

  }

  const random =
    Math.floor(Math.random() * 100) + 1;

  return `${prefix}-${String(random).padStart(3, "0")}`;

}

confirmBtn.addEventListener("click", () => {

  if (
    peopleCount < 1 ||
    peopleCount > 50
  ) {

    errorMessage.classList.remove("hidden");

    return;

  }

  const queueCode =
    generateQueueCode(peopleCount);

  const queueData = {

  queueCode,

  guests: peopleCount,

  wait: "15 mins",

  status: "Waiting",

  queueLength: 18,

  waitTime: "15 Mins",

  nowServing: "A-023"

};

  localStorage.setItem(
    "queueData",
    JSON.stringify(queueData)
  );
const allQueues =
JSON.parse(
  localStorage.getItem(
    "allQueues"
  )
) || [];

allQueues.push(queueData);

localStorage.setItem(
  "allQueues",
  JSON.stringify(allQueues)
);
  window.location.href =
    "./queue-status.html";

});

updateInputValue();