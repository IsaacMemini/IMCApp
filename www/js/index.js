function calculerIMC(){

    let poids = parseFloat(document.getElementById("poids").value);
    let taille = parseFloat(document.getElementById("taille").value);

    if(isNaN(poids) || isNaN(taille) || taille <= 0){
        alert("Veuillez entrer des valeurs valides");
        return;
    }

    let imc = poids / (taille * taille);

    let resultat = document.getElementById("resultat");

    let interpretation = "";
    let classe = "";

    if(imc < 16.5){
        interpretation = "Dénutrition";
        classe = "obesite";

    }else if(imc < 18.5){
        interpretation = "Maigreur";
        classe = "maigreur";

    }else if(imc < 25){
        interpretation = "Poids normal";
        classe = "normal";

    }else if(imc < 30){
        interpretation = "Surpoids";
        classe = "surpoids";

    }else if(imc < 35){
        interpretation = "Obésité modérée";
        classe = "obesite";

    }else if(imc < 40){
        interpretation = "Obésité sévère";
        classe = "obesite";

    }else{
        interpretation = "Obésité morbide";
        classe = "obesite";
    }

    resultat.className = "resultat " + classe;

    resultat.innerHTML =
        "IMC : " + imc.toFixed(2) +
        "<br><br>" +
        interpretation;
}