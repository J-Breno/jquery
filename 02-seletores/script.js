$(function () {
    $("div p").css("color", "red");
    $("article > p").css("color", "blue");
    $("div + p").css("background", "yellow");
    $("div ~ p").text("Irmão");
});
