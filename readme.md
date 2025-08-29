1.*****
# getElementById(id)

*Selects the first element with the given id
*we use it heavily
*A single element (or null)

# getElementsByClassName(cls)


*Selects all elements with the given class name.
*for using this we can get more html collection by using class name


# querySelector()

* gives us first element which match the css selector


# querySelectorAll()

** gives us all element which match the css selector


2.****


const newDiv = document.createElement('div');

newDiv.textContent = 'Hello, world!';

newDiv.className = 'my-div';   

document.body.appendChild(newDiv);



3. ***
Event Bubbling is the process where an event triggered on a child element bubbles up  through its navigate in the DOM element


4.***

Event Delegation is a process where we can add a single event listener to a parent element to handle events on its child elements.

*...it is used for

1. Reduces the number of event listeners.

2. Handles dynamically added elements.



