/* what does asynchronous mean?
	do not happen at the same time */

let customers = {
    customerName: "adut",
    customerEmail: "adut@example.com",
    customerPhone: "123-456-7890"
}

let jsonString = JSON.stringify(customers);
console.log(jsonString);

let json = '{"customerName": "adut",}'

let customer = JSON.parse(jsonString);
console.log(customer.customerName);

console.log("start");
setTimeout(function() {
    console.log("loading...");
}, 3000);
console.log("end");
