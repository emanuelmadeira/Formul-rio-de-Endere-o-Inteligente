const form = document.getElementById("formulario");
const cep = document.getElementById("cep");
const logradouro = document.getElementById("logradouro");
const numero = document.getElementById("numero");
const uf = document.getElementById("uf");

form.addEventListener("submit", e => {
    e.preventDefault();

    cep.value = cep.value.replace(/\D/g, "");
    if (cep.value.length != 8) {
        alert("Digite um CEP válido.");
        return;
    }
    if(uf.length < 2){
          alert("Digite UF válida.");
        return;
    }
    if (logradouro.value < 5) {
        alert("Digite um Logradouro com mais de 5 caracteres .");
        return;
    }

    console.log("CEP:", cep.value);
    console.log("logradouro:", logradouro.value);
    console.log("Número:", numero.value);
    console.log("UF:", uf.value);


    alert("Endereço cadastrado com sucesso")

})

numero.addEventListener("input", e => {
    
    let valor = e.target.value.toString();
    
    if (valor.length > 4) {
        e.target.value = valor.slice(0, 4);
    }
});

uf.addEventListener("input", e => {
    e.target.value = e.target.value.replace(/[^a-zA-Z]/g, "").toUpperCase()
});

cep.addEventListener("input", e => {
    let valor = e.target.value.replace(/\D/g, ""); // só números
    valor = valor.length > 5 ? valor.replace(/(\d{5})(\d{1,4}).*/, "$1-$2") : valor;
    e.target.value = valor;
});
