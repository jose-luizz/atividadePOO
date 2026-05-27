class Produto{
    constructor(){
        this.nomeDisplay = document.querySelector('#card-nome');
        this.preview = document.querySelector('#card-preview');
        this.estaAtivo  = false;
    }

    atualizarTexto(novoTexto){
        this.nomeDisplay.innerText = novoTexto;
    }

    mudarCor(novaCor){
        this.preview.style.backgroundColor = novaCor;
    }
    alternarStatus() { // ← novo método
        this.estaAtivo = !this.estaAtivo;

        if (this.estaAtivo) {
            this.preview.classList.add('ativo');
            this.preview.classList.remove('inativo');
        } else {
            this.preview.classList.add('inativo');
            this.preview.classList.remove('ativo');
    }
  }
}

const produto = new Produto();

document.querySelector('#in-nome').addEventListener('input', (event)=>{
    produto.atualizarTexto(event.target.value);
});

document.querySelector('#in-cor').addEventListener('input', (event)=>{
    produto.mudarCor(event.target.value);
});

document.querySelector('#card-preview').addEventListener('contextmenu', (event) => {
  event.preventDefault(); // impede o menu padrão do sistema
  produto.alternarStatus();
});