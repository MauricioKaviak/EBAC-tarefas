// Garante que o código só rode após o HTML estar 100% carregado
document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('cadastroForm');
    const cepInput = document.getElementById('cep');

    // REQUISITO: Restaurar os dados do formulário ao carregar a página.
    const campos = ['nome', 'email', 'telefone', 'cep', 'rua', 'bairro', 'cidade', 'estado'];
    campos.forEach(id => {
        const elemento = document.getElementById(id);
        if (elemento) {
            elemento.value = localStorage.getItem(id) || ''; 
        }
    });

    // REQUISITO: Preenchimento automático do endereço ao digitar o CEP.
    if (cepInput) {
        cepInput.addEventListener('blur', function() {
            const cep = cepInput.value.replace(/\D/g, '');

            if (cep.length === 8) {
                const url = `https://viacep.com.br/ws/${cep}/json/`;

                fetch(url)
                    .then(resposta => {
                        if (!resposta.ok) throw new Error('Erro na rede');
                        return resposta.json();
                    })
                    .then(dados => {
                        if (dados.erro) {
                            alert('CEP não encontrado!');
                            return;
                        }

                        // Preenche os campos do formulário
                        document.getElementById('rua').value = dados.logradouro || '';
                        document.getElementById('bairro').value = dados.bairro || '';
                        document.getElementById('cidade').value = dados.localidade || '';
                        document.getElementById('estado').value = dados.uf || '';

                        // Já salva o endereço buscado no Web Storage API
                        localStorage.setItem('rua', dados.logradouro || '');
                        localStorage.setItem('bairro', dados.bairro || '');
                        localStorage.setItem('cidade', dados.localidade || '');
                        localStorage.setItem('estado', dados.uf || '');
                    })
                    .catch(erro => {
                        console.error('Erro ao buscar o CEP:', erro);
                    });
            }
        });
    }

    // REQUISITO: Salvar os dados preenchidos no Web Storage API (localStorage)
    if (form) {
        form.addEventListener('input', function(evento) {
            const campo = evento.target;

            // Salva no localStorage em tempo real sempre que o usuário digita algo
            if (campo.id) {
                localStorage.setItem(campo.id, campo.value);
            }
        });
    }
});