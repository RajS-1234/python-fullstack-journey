let count = 0;

function render() {
    document.getElementById('root').innerHTML = `
        <h1>Counter: ${count}</h1>
        <button onclick="increment()">Increment</button>
        <button onclick="decrement()">Decrement</button>
    `;
}

window.increment = increment;
window.decrement = decrement;

function increment() {
    count++;
    render();
}

function decrement() {
    count--;
    render();
}

render(); 

//  i can make a better apporach, we can select a particular element and change the textcontent
//  but problem if element multiple place again select the html element and change the textcontent