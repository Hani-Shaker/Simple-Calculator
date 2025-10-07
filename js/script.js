let items = document.querySelectorAll(".row div");
let output = document.querySelector(".output");
let clearEqual = false;


items.forEach(function (item) {
  item.onclick = () => {
    if (clearEqual) {
      output.value = "";
      clearEqual = false;
    }
      if (output.value.length > 20) {
      output.value = output.value.substring(0, 20);
    }
    if (item.id == "equal") {
      try {
        output.value = eval(output.value);
        clearEqual = true;
      } catch (e) {
        // output.value = e;
        output.value = "Math Error";
        clearEqual = true;
      }
    }
    if (item.id == "clear")output.value = "";
    if (item.id == "del")output.value = output.value.split("").slice(0,-1).join("");
    // if (item.id != "clear") console.log("test");
    if (item.id === "") output.value += item.textContent;
  };
});
