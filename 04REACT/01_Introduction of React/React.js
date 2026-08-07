// Internal working of React

// // create a h1 element using js

// const element1 =document.createElement("h1");
// element1.textContent="hello coder army ";
// element1.className="element";
// element1.id="frist";
// element1.style.fontSize="30px";
// element1.style.backgroundColor="orange";
// element1.style.color="white";

// // create h2 element using js

// const element2 =document.createElement("h2");
// element2.textContent="strike is comming soon ";
// element2.className="element";
// element2.id="second";
// element2.style.fontSize="30px";
// element2.style.backgroundColor="orange";
// element2.style.color="white";

// const root=document.getElementById("root");
// root.append(element1);
// root.append(element2);



// attributes = {
//      className: "element",
//      id: "frist"
// }



// element = {
//      tag: "h1",
//      textContent: "hello coder army",
//      className: "element",
//      id:"frist",
//      style:{ fontSize:"20px",backgroundColor:"lightblue",color:"black" }
// }

// create a function for reuseable

// function createElement(tag,attributes,children){
//             const element=document.createElement(tag);
//             element.textContent=children;
//                for(const key in attributes) {
//                     if(key==='style') {
//                        Object.assign(element.style,attributes.style);
//                     } else {
//                         element[key]=attributes[key];  // take some time
//                     }
//                }
// //             element.className=attributes.className
// //             element.id=attributes.id
//                return element;
// }

// const element1=createElement("h1",{className:"element",id:"first",style:{fontSize:"20px",backgroundColor:"lightblue",color:"black"}},"hello coder army");
// const element2=createElement("h2",{className:"element",id:"second",style:{fontSize:"20px",backgroundColor:"pink",color:"green"}},"strike is comming soon");
// console.log(element1);
// console.log(element2);

// const root=document.getElementById("root");
// root.append(element1);
// root.append(element2);

/*-------------------------------------------------------------------------------------------------------------------------------------- */

// custom react

// react is object of js and this object have lot of method

// const React= {
//    createElement : function createElement(tag,attributes,children){
//             const element=document.createElement(tag);
//             for(const key in attributes) {
//                if(key==='style') {
//                   Object.assign(element.style,attributes.style);
//                }
//                else {
//                    element[key]=attributes[key];
//                }
//             }
//             element.textContent=children;
//             return element;
//    }
// }


// Custom reactdom

// // reactdom html document ke sath element ko attach karta hai

// const ReactDOM = {
//       render : function(child,parent) {
//          parent.append(child);
//       }
// }

// const element1=React.createElement("h1",{className:"element",id:"first",style:{fontSize:"20px",backgroundColor:"lightblue",color:"black"}},"hello coder army");
// const element2=React.createElement("h2",{className:"element",id:"second",style:{fontSize:"20px",backgroundColor:"pink",color:"green"}},"strike is comming soon");
// console.log(element1);
// console.log(element2);


// old way to render element in DOM 17 version

// const root=document.getElementById("root");
// ReactDOM.render(element1, root);
// ReactDOM.render(element2, root);


// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// orinal React return virtual dom like this 

// const element = {
//   type: "h1",
//   props: {
//     className: "element",
//     id: "first",
//     style: {
//       fontSize: "20px",
//       backgroundColor: "black",
//       color: "white",
//     },
//     children: ["strikeis comming soon"],
//   },
// };


const React = {
  createElement : function(type, props, ...children) {
    return {
      type,
      props: {
        ...props,
        children: children.length === 1 ? children[0] : children,
      },
    };
  }
}





// original ReactDOM

// in this reactdom problem, it remove previous data after add new element and second problem
// it is only able to insert single element ,if we insert more than two react - element render problem

// const ReactDOM = {
//   render: function (reactElement, root) {
//     root.innerHTML = "";

//     // Convert Virtual DOM to Real DOM

//     const element = document.createElement(reactElement.type);

//     const { props } = reactElement;

//     for (const key in props) {
//       if (key === "style") {
//         Object.assign(element.style, props.style);
//       } else if (key === "children") {
//         element.textContent = props[key];
//       } else {
//         element[key] = props[key];
//       }
//     }
//     root.append(element);
//   },
// };




// This function solves the problem of rendering multiple child nodes.
// If a React element has multiple children, it recursively converts
// each child into a real DOM node and renders them correctly.
//
// However, there is still one limitation:
// On every render, the entire container is cleared and recreated.
// The previous DOM is removed, and the new DOM is inserted from scratch.
//
// This is inefficient because only the changed parts should be updated.
// React solves this using the Virtual DOM, the diffing algorithm,
// and reconciliation to update only the necessary DOM nodes.



function createDOM(reactElement) {
  // Text node
  if (typeof reactElement === "string" || typeof reactElement === "number") {
    return document.createTextNode(reactElement);
  }

  // Create element
  const element = document.createElement(reactElement.type);

  const { props } = reactElement;

  for (const key in props) {
    if (key === "style") {
      Object.assign(element.style, props.style);
    } else if (key === "children") {
      const children = props.children;

      if (Array.isArray(children)) {
        children.forEach((child) => {
          element.appendChild(createDOM(child));
        });
      } else {
        element.appendChild(createDOM(children));
      }
    } else {
      element[key] = props[key];
    }
  }

  return element;
}



const ReactDOM = {
  render(reactElement, root) {
    root.innerHTML = "";

    const dom = createDOM(reactElement);

    root.appendChild(dom);
  },
};



// Create the first React element

const element1 = React.createElement(
  "h1", // HTML tag
  {
    className: "element", // CSS class
    id: "first", // Element ID
    style: {
      fontSize: "20px",
      backgroundColor: "lightblue",
      color: "black",
    }, // Inline styles
  },
  "Hello Coder Army" // Child text
);



// Create the second React element


const element2 = React.createElement(
  "h2", // HTML tag
  {
    className: "element",
    id: "second",
    style: {
      fontSize: "20px",
      backgroundColor: "pink",
      color: "green",
    },
  },
  "Strike is coming soon" // Child text
);



// Print both React elements in the console.
// These are JavaScript objects (Virtual DOM),
// not actual HTML elements.

console.log(element1);
console.log(element2);


//--------------------------------------------------------------------------
// Render React elements into the HTML document
// -------------------------------------------------------------------------


// step 1.
// Get the root container where the React element will be rendered.

// const root = document.getElementById("root");
// ReactDOM.render(element1, root); // ReactDOM.render(element1, root);
// ReactDOM.render(element2, root); // the container before rendering, the first element is removed and only the second element is displayed.


// Shorter version

// ReactDOM.render(element1,document.getElementById('root'));
// ReactDOM.render(element2,document.getElementById('root'));





// step 2

// it is also remove the Element and add div container in DOM

// // how to insert more than element into DOM

const div = React.createElement(
  "div",
  null,
  element1,
  element2,
  "i am rajneesh kumar",
);

ReactDOM.render(div, document.getElementById("root"));
console.log(div);


// internally 

// reat Element

// const div = React.createElement(
//   "div",
//   null,
//   React.createElement(
//     "h1",
//     {
//       className: "element",
//       id: "first",
//       style: { fontSize: "30px", backgroundColor: "orange", color: "white" },
//     },
//     "Hello Coder Army",
//   ),
//   React.createElement(
//     "h2",
//     {
//       className: "element",
//       id: "second",
//       style: { fontSize: "20px", backgroundColor: "pink", color: "green" },
//     },
//     "Strike is launched",
//   ),
// );


// virtual DOM

// const div = {
//   type: "h1",
//   props: {
//     children: [
//      {
//         type: "h1",
//         props: {
//             className: "element",
//             id: "first",
//             style: {
//               fontSize: "30px",
//               backgroundColor: "orange",
//               color: "white",
//             },
//        children: "hello coder Army",
//        }
//      },
//      {
//         type: "h1",
//         props: {
//             className: "element",
//             id: "first",
//             style: {
//               fontSize: "20px",
//               backgroundColor: "pink",
//               color: "green",
//             },
//        children: "strike is lounched",
//        }
//      },
//      "i am rajneesh kumar"
//     ]
//   }
// };



// problelm with react 

// first - it remove old data 
// second- code is very complex to write 

const element = React.createElement(
  "div",
  { style: { color: "red" } },
  React.createElement("h1", null, "Hello"),
  React.createElement("p", null, "Welcome"),
  React.createElement(
    "button",
    { onclick: () => alert("Clicked") },
    "Click Me"
  )
);


ReactDOM.render(element, document.getElementById("root"));





// step - 3

// first solution 

// // how it working

// const div = React.createElement('div',null,element1,element2,"i am rajneesh kumar"); // How it possible More than three argument

// // Main container to render react elements

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(div);

// console.log(div);
