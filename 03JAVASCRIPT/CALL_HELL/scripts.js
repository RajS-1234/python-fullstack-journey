// function placeOrder(callback) {
//             console.log("payment is processing");
//             setTimeout(() => {
//                 console.log("Payment is successful and order is placed");
//                 if (callback) {
//                     callback();
//                 }
//             }, 3000);
// }  



// function prepareFood(callback) {
//                console.log("your Food is being prepared");
//     setTimeout(() => {
//         console.log("Your order is now ready");
//         // pickUporder(); // it is hard coded here, if we want to change the function name then we have to change it here as well, this is called callback hell    
//         if (callback) {           
//                 callback();
//         }  
//     }, 3000);                 
// }

// function pickUpOrder(callback) {
//          console.log("Delivery boy is on way to pick up your order");
//                setTimeout(() => {
//                       console.log("i have picked up your order and on the way to deliver");
//                       if (callback) {
//                           callback();
//                       }
//                }, 3000);
// }
             

// // placeOrder();
// // prepareFood(); 

// placeOrder(prepareFood(pickUpOrder));








function placeOrder(callback) {
            console.log("payment is processing");
            setTimeout(() => {
               console.log("Payment is successful and order is placed");
               if (callback) {
                   callback();
               }
            }, 3000);
}  



function prepareFood(callback) {
    console.log("your Food is being prepared");
    setTimeout(() => {
        console.log("Your order is now ready");
        // pickUporder(); // it is hard coded here, if we want to change the function name then we have to change it here as well, this is called callback hell    
        if (callback) {           
                callback();
        }  
    }, 3000);                 
}




function pickUpOrder(callback) {
         console.log("Delivery boy is on way to pick up your order");
               setTimeout(() => {
                      console.log("i have picked up your order and on the way to deliver");
                      if (callback) {
                          callback();
                      }
               }, 3000);
}


function deliverOrder() {
    console.log("Your order is delivered");
}


placeOrder(()=>{
        prepareFood(()=>{
                pickUpOrder();
        });
})


// const Callback=()=>{
//         prepareFood();
// }  

// const Callback1=()=>{
//         pickUpOrder();
// }              