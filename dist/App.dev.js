"use strict";

var parent = React.createElement("div", {
  id: "parent"
}, [React.createElement("div", {
  id: "child1"
}, [React.createElement("h1", {
  id: "heading1"
}, "I am h1 tag"), React.createElement("h2", {
  id: "heading2"
}, "I am h2 tag")]), React.createElement("div", {
  id: "child2"
}, [React.createElement("h1", {}, "I am h1 tag"), React.createElement("h2", {}, "I am h2 tag")])]);
console.log(parent);
var root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
//# sourceMappingURL=App.dev.js.map
