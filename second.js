cart = ["pizza","coke","sandwich"];

function placeOrder(cart , callback){
    console.log("talking with Domino's....");

    setTimeout(()=>{
        console.log("Order Placed Succesfully");
        const order = {orderId: 221 , food: cart , restaurant: "Dominos" , location:"Dwarka"}
        callback(order);
    },2000)
}

function perparingOrder(order , callback){
    console.log("Pizza preparation started....");

     setTimeout(()=>{
        console.log("Pizza preparation Done");
        const foodDetails = {token: 12 , restaurant: order.restaurant , location: order.location}
        callback(foodDetails);
    },5000)
};

function pickupOrder(foodDetails , callback){
    console.log("Reaching restaurant for picking order");

      setTimeout(()=>{
        console.log("Picked up the order by Delivery Boy");
        const droplocation = foodDetails.location;
        callback(droplocation);
    },3000)
}

function deliveryOrder(droplocation){
    console.log("Delivery boy on the way");

      setTimeout(()=>{
        console.log("Order Delivered Successfully");
    },5000)
}

// placeOrder(perparingOrder);
placeOrder(cart, (order)=>{
    perparingOrder(order , (foodDetails)=>{
        pickupOrder(foodDetails, (droplocation)=>{
            deliveryOrder(droplocation);
        });
    });
});



// summary type for understanding 

// placeOrder(cart , callback)
// perparingOrder(order , callback)
// pickupOrder(foodDetails , callback)
// deliveryOrder(droplocation)