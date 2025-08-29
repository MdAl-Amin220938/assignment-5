1. What is the difference between **getElementById, getElementsByClassName, and querySelector / querySelectorAll**?
2. How do you **create and insert a new element into the DOM**?
3. What is **Event Bubbling** and how does it work?
4. What is **Event Delegation** in JavaScript? Why is it useful?
5. What is the difference between **preventDefault() and stopPropagation()** methods?

                Answer No-1 :

1. getElementById
 we can selects a  single element by its id attribute.

Return value: Returns the first element with the matching id.

Type: Returns a single element object (not a list).

Example:

let el = document.getElementById("myId");
console.log(el);


 Fastest method (since IDs are unique).

 Works only with id, and IDs should be unique.

2. getElementsByClassName
 Selects all elements with the given class name.

Return value: Returns a live HTMLCollection 

Type: Array-like object (not a real array, but iterable with loops).

Example:

let items = document.getElementsByClassName("myClass");
console.log(items[0]); 


--> Can select multiple elements.
--> Must loop through them if we want to work with all.

3. querySelector

 Selects the first element that matches a CSS selector.

Return value: A single element object (or null if none found).

Type: Element.

Example:

let el = document.querySelector(".myClass"); 
let el2 = document.querySelector("#myId");  
let el3 = document.querySelector("div p");  

--> Very flexible (supports full CSS selectors).
--> Only returns the first match.

4. querySelectorAll

 Selects all elements that match a CSS selector.

Return value: Returns a static NodeList (doesn’t auto-update if DOM changes).

Type: Array-like (can use forEach).

Example:

let items = document.querySelectorAll(".myClass");
items.forEach(el => console.log(el));


--> More modern & flexible, can use CSS selectors.

--> Unlike getElementsByClassName, it’s not live.


                     Answer No-2 :

----> Steps to Create & Insert an Element:

Create the element → document.createElement("tagName")

Add content or attributes → .textContent, .innerHTML, .setAttribute()

Insert into the DOM → .appendChild(), .append(), .prepend(), .insertBefore(), etc.

 Ex- 1: Append at the end
 1. Create a new <p> element
let newPara = document.createElement("p");

 2. Add some text
newPara.textContent = "Hello, I am a new paragraph!";

 3. Insert into the body (at the end)
document.body.appendChild(newPara);

 Ex- 2: Insert inside a specific element
<div id="container">
  <h2>My Container</h2>
</div>

let newDiv = document.createElement("div");
newDiv.textContent = "I am inside the container!";
document.getElementById("container").appendChild(newDiv);

 Ex- 3: Insert at the beginning
let newItem = document.createElement("li");
newItem.textContent = "First Item";

// Insert at the beginning of <ul>
let ul = document.querySelector("ul");
ul.prepend(newItem);

 Ex- 4: Insert before a specific element
let newHeading = document.createElement("h3");
newHeading.textContent = "Inserted Before!";

let reference = document.querySelector("h2");
document.body.insertBefore(newHeading, reference);

 Ex- 5: Using innerHTML (quick but less safe )
document.getElementById("container").innerHTML += "<p>Added with innerHTML</p>";


 This is simpler, but not recommended if we’re inserting user input (security risk: XSS).

preference: Use createElement + appendChild/append for safety and control.   



                         Answer No-3 :

 Event Bubbling মানে হলো যখন একটি element-এ কোনো event (যেমন – click) ঘটে, তখন সেটি প্রথমে সেই element-এ কাজ করে।
এরপর event টা ধাপে ধাপে উপরের parent element, তার parent element হয়ে একেবারে document পর্যন্ত চলে যায়।
এটাই event bubble up করা।

 উদাহরণ :
<div id="parent" style="padding:20px; background:lightblue;">
  Parent
  <button id="child">Click Me</button>
</div>

document.getElementById("child").addEventListener("click", function() {
  console.log("Child clicked");
});

document.getElementById("parent").addEventListener("click", function() {
  console.log("Parent clicked");
});

document.body.addEventListener("click", function() {
  console.log("Body clicked");
});


 এখন যদি button (child)-এ click করি, output হবে:

Child clicked
Parent clicked
Body clicked


মানে event প্রথমে child-এ কাজ করছে, তারপর parent-এ, তারপর body-তে গিয়ে পৌঁছাচ্ছে।

 Event Bubbling বন্ধ করা যায় কিভাবে?

যদি চাই event টা আর উপরে না যাক, তাহলে event.stopPropagation() ব্যবহার করা হয়।

document.getElementById("child").addEventListener("click", function(event) {
  console.log("Child clicked");
  event.stopPropagation(); 
});


এবার শুধু "Child clicked" হবে।

 Event Flow এর তিন ধাপ:

JavaScript-এ কোনো event ঘটলে flow তিন ধাপে হয়:

Capturing phase → event যায় উপরের দিক থেকে target element পর্যন্ত (document → html → body → parent → child)।

Target phase → event কাজ করে আসল target element-এ (যেটায় click করা হলো)।

Bubbling phase → event আবার নিচ থেকে উপরে ফিরে যায় (child → parent → body → html → document)।

 ডিফল্টভাবে addEventListener bubbling phase-এ কাজ করে।
যদি capturing phase-এ শুনতে চাই, তাহলে তৃতীয় parameter true দিতে হবে:

element.addEventListener("click", handler, true);


 সংক্ষেপে:

Event bubbling মানে event নিচ থেকে উপরে ছড়ানো।

এটা JavaScript-এর default আচরণ।

চাইলে event.stopPropagation() দিয়ে বন্ধ করা যায়।

Capturing হলো এর উল্টো দিক (উপরে থেকে নিচে যাওয়া)।                        



                Answer no- 4:

Event Delegation হলো এমন একটি কৌশল যেখানে আমরা প্রত্যেকটা child element-এ আলাদা event listener না দিয়ে, বরং তাদের parent element-এ একটাই event listener দেই।
যখন কোনো child element-এ event ঘটে, সেটা event bubbling এর মাধ্যমে parent পর্যন্ত পৌঁছায়, আর parent সেই event ধরতে পারে।

 আমরা তারপর event.target ব্যবহার করে বুঝতে পারি কোন child element-এ event ঘটেছে।

🔹 উদাহরণ: Delegation ছাড়া
<ul id="menu">
  <li>Home</li>
  <li>About</li>
  <li>Services</li>
  <li>Contact</li>
</ul>

// প্রতিটি <li>-তে আলাদা listener
document.querySelectorAll("#menu li").forEach(item => {
  item.addEventListener("click", () => {
    console.log("Clicked:", item.textContent);
  });
});


 যদি নতুন <li> যোগ করা হয়, তাতে কোনো listener কাজ করবে না যতক্ষণ না আবার আলাদাভাবে সেট করা হয়।

 উদাহরণ: Delegation সহ
document.getElementById("menu").addEventListener("click", function(event) {
  if(event.target.tagName === "LI") {
    console.log("Clicked:", event.target.textContent);
  }
});


 এখানে শুধু একটা listener parent <ul>-এ দেওয়া হয়েছে।
নতুন কোনো <li> যোগ করলে, সেটার জন্য আলাদা listener দিতে হবে না—এখনো কাজ করবে।

 usefulness of  Event Delegation :

পারফরম্যান্স → অনেক child element-এ আলাদা listener না দিয়ে, parent-এ একটা দিলেই যথেষ্ট।

Dynamic element → যেসব element পরে DOM-এ যোগ হবে, সেগুলোর জন্যও কাজ করবে।

কোড সহজ হয় → loop করে বারবার listener বসাতে হয় না।

সংক্ষেপে:
Event Delegation মানে parent element-এ listener বসিয়ে child element-এর event ধরা।
এটা কম মেমোরি ব্যবহার করে, dynamic element-এর জন্য কাজ করে, আর কোডকে সহজ করে।    



              Answer no -5:

1. event.preventDefault()

কোনো element-এর ডিফল্ট ব্রাউজার বিহেভিয়ার বন্ধ করে।

কিন্তু event টা parent পর্যন্ত bubble হয়ে যাবে।

উদাহরণ:

<a href="https://google.com" id="link">Go to Google</a>

document.getElementById("link").addEventListener("click", function(event) {
  event.preventDefault(); // লিঙ্কের ডিফল্ট কাজ (redirect) বন্ধ
  console.log("লিঙ্কে ক্লিক হয়েছে, কিন্তু Google-এ যায়নি!");
});


--> লিঙ্কে ক্লিক করলে পেজ Google-এ যাবে না।

2. event.stopPropagation()

 event-কে parent element পর্যন্ত bubble হওয়া বন্ধ করে।

কিন্তু element-এর ডিফল্ট কাজ চালু থাকবে।

উদাহরণ:

<div id="parent">
  <button id="child">Click Me</button>
</div>

document.getElementById("child").addEventListener("click", function(event) {
  console.log("Child clicked");
  event.stopPropagation(); // parent পর্যন্ত যেতে দেবে না
});

document.getElementById("parent").addEventListener("click", function() {
  console.log("Parent clicked");
});


এখন বাটনে ক্লিক করলে শুধু "Child clicked" দেখাবে, "Parent clicked" আর হবে না।

তুলনামূলক চার্ট

preventDefault()	element-এর ডিফল্ট action বন্ধ করে	form submit আটকানো, লিঙ্কে redirect আটকানো, right-click menu বন্ধ করা
stopPropagation()	event কে parent পর্যন্ত bubble হওয়া বন্ধ করে	child element-এ ক্লিক করলে parent-এ যেন না যায়

একসাথে ব্যবহার :

কখনও কখনও দুটো একসাথে দরকার হয়, যেমন form এ:

document.querySelector("form").addEventListener("submit", function(event) {
  event.preventDefault();    // ফর্ম সাবমিট হয়ে পেজ reload হবে না
  event.stopPropagation();   // ইভেন্ট আর parent পর্যন্ত যাবে না
  console.log("Form টা JS দিয়ে হ্যান্ডেল হলো!");
});

 সংক্ষেপে:

preventDefault() → element-এর ডিফল্ট কাজ থামায়।

stopPropagation() → event-কে উপরে যাওয়া (bubble হওয়া) বন্ধ করে।
