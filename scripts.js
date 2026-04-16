let inputTexto = document.querySelector(".input-texto")
let traducao = document.querySelector(".trdução")
let indioma = document.querySelector(".idioma")

async function traduzir(){

    let endereco = "https://api.mymemory.translated.net/get?q=" 
    + inputTexto.value
    + "&langpair=pt-BR|"
    + indioma.value

    let resposta = await fetch(endereco)

    let dados = await resposta.json()

    traducao.innerHTML = dados.responseData.translatedText
}
 
function ouvirvoz(){
    let voz = window.webkitSpeechRecognition

    let reconhecimentovoz = new voz()
   
    reconhecimentovoz.lang = "pt-BR"

    reconhecimentovoz.onresult = (evento) =>{
      let textotranscicao = evento.results[0][0].transcript

      console.log(textotranscicao)
      inputTexto.innerHTML = textotranscicao
      traduzir()
    }
    reconhecimentovoz.start()
}


 



