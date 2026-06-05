$(document).ready(function() {
    const photos = {
        room: "https://img.freepik.com/free-vector/kids-attic-bedroom-interior_107791-25388.jpg?semt=ais_hybrid&w=740&q=80",
        street: "https://img.freepik.com/premium-vector/city-street-cartoon-urban-structure-buildings-crossroad-panoramic-outdoor-picture_80590-8159.jpg"
    };

    function showPhoto(newSrc) {
        $("#dynamicPhoto").attr("src", newSrc)
                          .css({width: '0px', height: '0px', opacity: 0})
                          .animate({width: '200px', height: '200px', opacity: 1}, 600);
    }

    $("#btnRoom").click(function() {
        showPhoto(photos.room);
    });

    $("#btnStreet").click(function() {
        showPhoto(photos.street);
    });
});