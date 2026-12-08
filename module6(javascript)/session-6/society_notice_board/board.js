
let title = document.getElementById("boardTitle");
title.innerHTML = "<span>Green Valley Society</span>";
let date = document.getElementById("boardDate");
date.innerHTML = "Updated: 12 Nov";



let urgentNotice = document.querySelector(".urgent");
urgentNotice.style.color = "red";
urgentNotice.style.fontWeight = "bold";
urgentNotice.style.backgroundColor = "lightyellow";



let addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", function() {
    let input = document.getElementById("newNotice");
    let noticeList = document.getElementById("noticeList");

    let newItem = document.createElement("li");
    newItem.innerHTML = input.value;

    noticeList.appendChild(newItem);

    input.value = "";
});


let count = noticeList.children.length;

document.getElementById("noticeCount").innerHTML =
    "Total Notices: " + count;

if (count > 3) {
    title.style.color = "red";
}