$(document).ready(function () {
    console.log(window.innerWidth)
    //toute foncions
        function update_style(e) {
        $(".translate").css({
                "transform" : ` translateX(-${tableau.indexOf(e.target.id)}00%)`,
        })
        tableau.forEach((value) => {
            if(value == e.target.id) $(`#${value}`).css({"background-color" : color[tableau.indexOf(e.target.id)],"color" : "white"})
            else $(`#${value}`).css({"background-color" : "white","color" : "#707070"})
        })
    }
    function scroll_to_contact(binaire) {
        if(window.innerWidth >= 586 ) $(".for_vertical_scroll").css({
            "transform" :  binaire ? "translateY(-50%)" : "translateY(0%)",
            "transition" : "0.5s",
        }) 
        else if(window.innerWidth < 586){
            $(".height_interactive").css({
                "height" : binaire ? "70%" : "35%",
                // "padding-top" : binaire ? "-35%" : "initial",
                "transition" : "all 0.5s",

            })
             $(".for_vertical_scroll").css({
            "transition" : "all ease-in-out 0.5s"
        })
            $(".div_to_download_and_name_container").toggle(400);
    }
        if(binaire) {
            $("#little_for_phone").addClass("special_image_about");    
        } else if(binaire == 0) $("#little_for_phone").removeClass("special_image_about");
}


    AOS.init()
    // scroll_to_contact(0)
    const tableau = ["FullStack","Assistances","Quelques"]
    const color = ["#F7DF1E","#E08114","#478934"]
    tableau.forEach((element) => {
        const html = $(`#${element}`)
        html.on("click",update_style);                   
    })
    $("#input").on("keydown",(r) => {
        if(r.key == "Enter" && r.target.value == "clear") {
            $("#true_terminal").empty()
            r.target.value = ""
        }
        else if(r.key == "Enter") {
            $("#true_terminal").empty()
            data.mise_en_maj_(r.target.value.toString().toLowerCase(),(result) => {
                if(r.target.value === "help" && !result) {
                    $("#true_terminal").append(`<p class="text-success ms-3">(help) :</p>`);
                    let table = [
                        "help : Pour savoir les commandes dispos",
                        "clear : Pour effacer tout",
                        "le nom de technologie pour avoir plus d'info sur chaque technologie. \n Liste disponible : node, python, vue, bootstrap, mongoose, mysql."
                    ]
                    table.forEach((element) => $("#true_terminal").append(`<p class="text-success ms-3">(help) : ${element}</p>`))

                }
                else if(!result) {
                    $("#true_terminal").append(`<p class="text-danger ms-3"> Saisissez une commande valable (help)</p>`);  
                } else {
                    $("#true_terminal").append(`<p class="text-danger ms-3">${result.title}</p>`);
                    Array.from(result.typo).forEach((element) => {
                    $("#true_terminal").append(`<p class="text-success ms-5">${element.subtitle}</p>`);
                    $("#true_terminal").append(`<p class="text-light ms-2">${element.content}</p>`);
                })
                }
                r.target.value = ""
            })

        }
    })
    $("#me_contacter").on("click",() => scroll_to_contact(1))
    $("#retour_to_principale_page").on("click",() => scroll_to_contact(0))
});
