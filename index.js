let bank = [];

let odds = [];

let evens = [];

function moveOne() {
  if (bank.length === 0) {
    return;
  } else if (bank[0] % 2 === 0) {
    evens.push(bank[0]);
  } else {
    odds.push(bank[0]);
  }
  bank.shift();
}

function moveAll() {
  for (let i = 0; i < bank.length; i++) {
    if (bank[i] % 2 === 0) {
      evens.push(bank[i]);
    } else {
      odds.push(bank[i]);
    }
  }
  bank.length = 0;
}

function inputForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
    Add a number to the bank</label>
    <input name="inputNum" type="number" required="true" min="1" />
    <button type="submit">Add number</button>
    <button type="button" id="sort1">Sort 1</button>
    <button type="button" id="sortAll">Sort All</button>
    `;

  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData($form);
    const num = Number(data.get("inputNum"));
    bank.push(num);

    render();
  });

  const sort1 = $form.querySelector("#sort1");
  sort1.addEventListener("click", (event) => {
    event.preventDefault();
    moveOne();

    render();
  });

  const sortAll = $form.querySelector("#sortAll");
  sortAll.addEventListener("click", (event) => {
    event.preventDefault();
    moveAll();

    render();
  });

  return $form;
}

function listDisplay(list) {
  if (list.length === 0) {
    return "";
  }

  return list.join(" ");
}

//Rendering

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Odds and Events</h1>
<form></form>
<h2>Bank</h2>
<div id="bankdisplay"></div>
<h2>Odds</h2>
<div id="oddsdisplay"></div>
<h2>Evens</h2>
<div id="evensdisplay"></div>
    `;
  $app.querySelector("form").replaceWith(inputForm());
  $app.querySelector("#bankdisplay").innerHTML = listDisplay(bank);
  $app.querySelector("#oddsdisplay").innerHTML = listDisplay(odds);
  $app.querySelector("#evensdisplay").innerHTML = listDisplay(evens);
}

render();
