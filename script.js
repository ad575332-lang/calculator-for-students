function addExpense() {
    let amount = Number(document.getElementById("amount").value);
    console.log(amount)
    if (amount == 0) {
        return
    }
    let total_price = Number(document.getElementById("total-price").textContent);
    let new_total = document.getElementById("total-price").textContent = (total_price + amount).toFixed(2);
    let category = document.getElementById("category").value;
    console.log(category)
    if (category === "food") {
        let txt_food = Number(document.getElementById("txt-food").textContent);
        let new_food = document.getElementById("txt-food").textContent = (txt_food + amount).toFixed(2);
        
    } else if (category === "transport") {
          let txt_transport = Number(document.getElementById("txt-transport").textContent);
          let new_transport = document.getElementById("txt-transport").textContent = (txt_transport + amount).toFixed(2);
            
      } else if (category === "rent") {
          let txt_rent = Number(document.getElementById("txt-rent").textContent);
          let new_rent = document.getElementById("txt-rent").textContent = (txt_rent + amount).toFixed(2);
        
      } else if (category === "fun") {
          let txt_fun = Number(document.getElementById("txt-fun").textContent);
          let new_fun = document.getElementById("txt-fun").textContent = (txt_fun + amount).toFixed(2);
            }
    document.getElementById("bar-food").style.width = (Number(document.getElementById("txt-food").textContent) / new_total) * 100 + "%";
    document.getElementById("bar-transport").style.width = (Number(document.getElementById("txt-transport").textContent) / new_total) * 100 + "%";
    document.getElementById("bar-rent").style.width = (Number(document.getElementById("txt-rent").textContent) / new_total) * 100 + "%";
    document.getElementById("bar-fun").style.width = (Number(document.getElementById("txt-fun").textContent) / new_total) * 100 + "%";
}

