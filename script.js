let myWork = [];
let total = 0;

document.querySelector('#countNum').innerText = myWork.length;
document.querySelector('#total').innerText = total;

function myClick(button){

    let parent = button.parentElement;

    let title = parent.querySelector('h3').innerText;
    let priceText = parent.querySelector('p').innerText;

    let price = Number(priceText.replace("Rs","").trim());

    let object = {
        title: title,
        price: price,
    };

    myWork.push(object);
    total += price;

    showOrder();
    updateTop();
}

// ✅ Update top cart + total
function updateTop(){
    document.querySelector('#countNum').innerText = myWork.length;
    document.querySelector('#total').innerText = total;
}

// ✅ Show order with correct index
function showOrder(){

    let listDiv = document.querySelector('#orderList');
    listDiv.innerHTML = "";

    myWork.forEach(function(item, index){
        listDiv.innerHTML += `
        <div>
            <h4>
                ${item.title} - Rs ${item.price}
                <button onclick="removeItem(${index})">❌</button>
            </h4>
        </div>`;
    });
}

// ✅ Remove item
function removeItem(index){
    total -= myWork[index].price;
    myWork.splice(index, 1);

    showOrder();
    updateTop();
}

// ✅ WhatsApp order
function orderWhatsApp(){

    if(myWork.length === 0){
        alert("Cart is empty!");
        return;
    }

    let message = "🍽️ *New Order* \n\n";

    myWork.forEach(function(item){
        message += item.title + " - Rs " + item.price + "\n";
    });

    message += "\n💰 Total: Rs " + total;

    let phoneNumber = "923363005923";

    let url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}