// map 
// map() is a built-in array method that creates a brand-new array populated with 
// the results of calling a provided function on every single element in the calling array.

arr = [10, 20, 30, 40, 50];

const newArr= arr.map((num)=> num*5);

console.log(newArr);



// custem map function

arr.mapping = function(callback) {
             let newArr = []
             
             for(let data of this) {
                 newArr.push(callback(data))
             }
             return newArr
}

console.log(arr.mapping((num)=> num*10));