const data=[
    {id:"a",news:"pakistan cannot be found since 2 days"},
    {id:"b",news:"charon kaya found on north korea border"},
    {id:"c",news:"from monday nepal will be on state of india"},
    {id:"d",news:"nepal you are in danger"},
    {id:"e",news:"india launches another succesful space mission"},
    {id:"f",news:"students are using AI tools more in education"},
    {id:"g",news:"countries are focusing more on AI development"},
    {id:"h",news:"countries are focusing moreon digital currency development"},
    {id:"i",news:"reasearchers are working on cleaner energy solutions"},
    {id:"j",news:"social media platforms are implementing stricter content moderation policies"},
    {id:"k",news:"climate changes causes record heat in many countries"},
    {id:"l",news:"new technologies is improving online learning"},
    {id:"m",news:"electric cars are becoming more popular"},
    {id:"n",news:"global economy is showing signs of rcovery"},
    {id:"o",news:"new study reveals health benefits of meditation"},
]

function findNews(data, id){

    for(let i = 0; i < data.length; i++){

        if(data[i].id == id){
            return data[i];
        }

    }

}

console.log(findNews(data,"b"));