let questions=[ "avez vous de la fievre ?",
    "avez vous des vomissemnts ?",
    "avez vous de la diarrhee ?",
    "avez vous des maux de tete ?",
   "avez vous de la toux ?"
];
let score=0
for (let i = 0; i < questions.length; i++) {
  
    let reponse =prompt(questions[i] + " (oui/non)");
    if(reponse.toLocaleLowerCase()!=="oui" || reponse.toLocaleLowerCase()!=="non"){
        alert("reponse invalide , essayez encore !!!!" )
        break;
       
    }
    if (reponse.toLocaleLowerCase()=="oui") {
        score=score+20
    }
}
if (score>=1 && score<=49){
    alert(" felicitation vous etes en bonne sante !!!!"+score +" %")
}else if (score>=50 && score<=80){
    alert("vous etes a risque de corona , consultez un medecin !!!!"+score+" %")
}else if (score>=80 && score<=100){
    alert("vous devez etre en quarantaine cas grave!"+score+" %")
}else{
    alert("reponse invalide , essayez encore !!!!")
}