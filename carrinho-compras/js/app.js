       //Adicione validações no código para garantir que o usuário só consiga adicionar produtos ao carrinho 
       // se tiver selecionado um produto válido e inserido uma quantidade válida. 
       // Se a entrada não for válida, exiba uma mensagem de erro apropriada.
       
       let  totalGeral=0;
  
 function exibirCarrinhoTotal(tag,texto ){

 let campo = document.querySelector(tag); 
campo.innerHTML = texto;

 }
 limpar();
   function adicionar(){
      let produto = document.getElementById('produto').value;
     let nomeDoProduto=produto.split('-')[0];
     let valorProduto=produto.split('R$')[1];
     let qtd= document.getElementById('quantidade').value;
     let preco = qtd*valorProduto;
     let inteiro = qtd%1;
      if (qtd>0 && inteiro===0 ){
      let compras= document.getElementById('lista-produtos');
          compras.innerHTML=compras.innerHTML+`<section class="carrinho__produtos__produto">
                            <span class="texto-azul">${qtd}x</span> ${nomeDoProduto}- <span class="texto-azul">R$${preco}</span></section>`
      
    // 
          totalGeral= totalGeral+preco;  
          exibirCarrinhoTotal('p',`Total: R$ ${totalGeral}`);
        }
        else{

           alert('quantidade invalida');

        }


    }
    function limpar() {
    totalGeral = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    exibirCarrinhoTotal('p',`Total: R$ ${totalGeral}`);
}