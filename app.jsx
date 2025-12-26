const heading = 
    React.createElement("div", {id:"parent"}, 
        [React.createElement("div", {id:"child"}, 
            [React.createElement("h1", {}, "Happy learning React"), React.createElement("h2", {}, "Let's build something awesome")]),React.createElement("div", {id:"child2"}, 
            [React.createElement("h1", {}, "Happy learning React"), React.createElement("h2", {}, "Let's build something awesome")]) ]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
console.log(heading);