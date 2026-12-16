function change_images() {
    let a = document.getElementById("mycar").alt

if (a == "Car") {
    document.getElementById("mycar").src="images/img2.jpg"
    document.getElementById("mycar").alt="Ferrari"
    document.getElementById("mytext").value="Ferrari Car"
}
else if (a == "Ferrari") {
    document.getElementById("mycar").src="images/img1.avif"
    document.getElementById("mycar").alt="Honda"
    document.getElementById("mytext").value="Honda Car"
}
else if (a == "Honda") {
    document.getElementById("mycar").src="images/img2.jpg"
    document.getElementById("mycar").alt="Civic"
    document.getElementById("mytext").value="Civic Car"
}
else{
    document.getElementById("mycar").src="images/img3.jpg"
    document.getElementById("mycar").alt="Car"
    document.getElementById("mytext").value="BMW Car"
}
}
