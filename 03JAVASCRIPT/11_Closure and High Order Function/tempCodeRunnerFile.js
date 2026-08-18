
function CreateCounter(){
     function increment() {
         console.log("i am increment function");  
         return 20;    
     
     }
     return increment();
//      increment();
}

console.log(CreateCounter());
