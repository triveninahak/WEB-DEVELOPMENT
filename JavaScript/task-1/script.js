
//for upload file approch
let btn = document.querySelector("#btn");
let fileip = document.querySelector("#fileip");

btn.addEventListener("click", function () {
  fileip.click();
});

fileip.addEventListener("change", function (dets) {
  // console.log(dets);
  //  console.log(dets.target.files[0].name);
   btn.textContent = dets.target.files[0].name;
});

