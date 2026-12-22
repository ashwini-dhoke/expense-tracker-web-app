let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
   localStorage.setItem("transactions", JSON.stringify(transactions));
}
function formatMoney(n){
   const sign = n < 0 ? "-" : "";
   return sign + "Rs " + Math.abs(n).toLocaleString("en-In");
}

function updateTotals() {
   let income = 0;
   let expenses = 0;


   transactions.forEach(t => {
      if (t.type === "income") {
         income += t.amount;
      } else {
         expenses += t.amount;
      }
   });

   document.querySelector("#income").textContent = formatMoney(income);
   document.querySelector("#expenses").textContent = formatMoney(expenses);
   document.querySelector("#balance").textContent = formatMoney(income - expenses);
   document.querySelector("#count").textContent = transactions.length;

   if (income - expenses < 0) {
      document.querySelector("#balance").style.color = "red";
   }
   else {
      document.querySelector("#balance").style.color = "blue";
   }
}

//read the values
document.querySelector("#addbtn").addEventListener("click", function () {
   const description = document.querySelector("#description").value;
   const amount = Number(document.querySelector("#amount").value);
   const category = document.querySelector("#category").value;


   // reads which radio btn is selected
   const type = document.querySelector('input[name="type"]:checked').value;

   //stops when you give wrong input
   if (description === "" || amount <= 0) {
      alert("Please enter valid input");
      return;
   }


   const transaction = {
      id: Date.now(),
      description: description,
      amount: amount,
      category: category,
      type: type
   };
   transactions.push(transaction);
   saveData();
   renderTransactions();
   renderChart();
   updateTotals();
   //refresh cards
   document.querySelector("#description").value = "";
   document.querySelector("#amount").value = "";

});

function renderTransactions() {

   const list = document.querySelector("#transactionList");
   list.innerHTML = "";
   transactions.forEach(t => {
      list.innerHTML += `<div class="item">
      <div>
      <p>${t.description}</p>
      <small>${t.category}</small>
      </div>
      <div class="right-side">
      <span class="${t.type}>${formatMoney(t.amount)}</span>
      </div>
      </div>`;
   });
}


let spendChart
function renderChart() {
   const totals = {};
   transactions.forEach(t => {
      if (t.type == "expense") {
         totals[t.category] = (totals[t.category] || 0) + t.amount;
      }
   });
   const labels = Object.keys(totals);
   const values = Object.values(totals);

   if (spendChart) spendChart.destroy();

   spendChart = new Chart(document.querySelector("#spendChart"), {
      type: "doughnut",
      data: {
         labels: labels,
         datasets: [{ data: values }]
      }
   });
}



function deleteTransaction(id) {
   transactions = transactions.filter(t => t.id !== id);
   saveData();
   renderTransactions();
   renderChart();
   updateTotals();
}

renderTransactions();
renderChart();
updateTotals();

document.querySelector("#clearbtn").addEventListener("click", function () {
   if (confirm("Delete all transactions?")) {
      transactions = [];
      saveData();
      renderTransactions();
      renderChart();
      updateTotals();
   }
});