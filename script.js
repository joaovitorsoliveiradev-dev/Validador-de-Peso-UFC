function handleWeightVerify(){
    let texto = document.querySelector("h2")
    let peso = document.querySelector("#peso").value; 
    
    if ( peso <56.7){
        texto.innerHTML = `O seu peso de ${peso}kg é considerado Peso-Mosca`;
    } else if (peso >= 56.7 && peso <= 61.2){
        texto.innerHTML = `O seu peso de ${peso}kg é considerado Peso-Galo`;
    } else if (peso >= 61.2 && peso <= 65.8){
        texto.innerHTML = `O seu peso de ${peso}kg é considerado Peso-Pena`;
    } else if (peso >= 65.8 && peso <= 70.3){
        texto.innerHTML = `O seu peso de ${peso}kg é considerado Peso-Leve`;
    } else if (peso >= 70.3 && peso <= 77.1){
        texto.innerHTML = `O seu peso de ${peso}kg é considerado Peso Meio-Médio`;
    } else if (peso >= 77.1 && peso <= 83.9){
        texto.innerHTML = `O seu peso de ${peso}kg é considerado Peso Médio`;
    }  else if (peso > 83.9 && peso <= 93.0){
        texto.innerHTML = `O seu peso de ${peso}kg é considerado Peso Meio-Pesado`;
    }   else if (peso > 93.0 && peso <= 120.2){
        texto.innerHTML = `O seu peso de ${peso}kg é considerado Peso Pesado`;
    }   else{
        texto.innerHTML = `O seu peso de ${peso}kg é considerado Peso Não Classificado`;
    }
}