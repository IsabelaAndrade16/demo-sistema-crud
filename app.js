$(document).ready(function() {

    function getClientes() {
        return JSON.parse(localStorage.getItem('clientes_db')) || [];
    }

    const usuarioEstaLogado = localStorage.getItem('usuarioLogado') === 'true';

    /* =========================================
       1. INTELIGÊNCIA DA LANDING PAGE (index.html)
       ========================================= */
    if ($('#index-page').length > 0) {
        if (usuarioEstaLogado) {
            $('.btn-login-dinamico')
                .html('Ir para o Painel <i class="bi bi-arrow-right ms-2"></i>')
                .attr('href', 'dashboard.html')
                .removeClass('btn-outline-primary btn-primary')
                .addClass('btn-success');
        }
    }

    /* =========================================
       2. LÓGICA DE LOGIN E PROTEÇÃO
       ========================================= */
    if (window.location.pathname.endsWith('login.html')) {
        if (usuarioEstaLogado) {
            window.location.href = 'dashboard.html';
        }

        // NOVIDADE: Botão de Mostrar/Ocultar Senha
        $('#btn-toggle-senha').on('click', function() {
            const inputSenha = $('#senha');
            const icone = $(this).find('i');
            
            if (inputSenha.attr('type') === 'password') {
                inputSenha.attr('type', 'text');
                icone.removeClass('bi-eye').addClass('bi-eye-slash');
            } else {
                inputSenha.attr('type', 'password');
                icone.removeClass('bi-eye-slash').addClass('bi-eye');
            }
        });
    }

    if ($('#dashboard-page').length > 0) {
        if (!usuarioEstaLogado) {
            window.location.href = 'login.html';
        } else {
            carregarTabela();
        }
    }

    $('#form-login').on('submit', function(e) {
        e.preventDefault(); 
        const email = $('#email').val();
        const senha = $('#senha').val();

        if(email === 'admin@admin.com' && senha === '123456') {
            localStorage.setItem('usuarioLogado', 'true');
            window.location.href = 'dashboard.html';
        } else {
            alert('Dados incorretos! Use admin@admin.com e 123456');
        }
    });

    $('#btn-logout').on('click', function() {
        localStorage.removeItem('usuarioLogado');
        window.location.href = 'index.html';
    });


    /* =========================================
       3. LÓGICA DO CRUD E FILTROS (DASHBOARD)
       ========================================= */
    function setClientes(dados) {
        localStorage.setItem('clientes_db', JSON.stringify(dados));
    }

    // Função modificada para aceitar termo de busca
    function carregarTabela(termoBusca = '') {
        const clientes = getClientes();
        const tbody = $('#tabela-clientes');
        tbody.empty(); 

        // NOVIDADE: Atualiza o card de estatísticas
        $('#stat-total-clientes').text(clientes.length);

        // NOVIDADE: Filtra os clientes com base no que foi digitado na barra de pesquisa
        const clientesFiltrados = clientes.filter(cliente => {
            const nomeMatches = cliente.nome.toLowerCase().includes(termoBusca.toLowerCase());
            const cargoMatches = cliente.cargo.toLowerCase().includes(termoBusca.toLowerCase());
            return nomeMatches || cargoMatches; // Retorna se achar no nome OU no cargo
        });

        if (clientesFiltrados.length === 0) {
            tbody.append('<tr><td colspan="3" class="text-center text-muted py-4">Nenhum cliente encontrado.</td></tr>');
            return;
        }

        clientesFiltrados.forEach(function(cliente) {
            // NOVIDADE: Botões agora usam apenas ícones (bi-pencil e bi-trash) e classe .btn-acao do CSS
            const linha = `
                <tr>
                    <td class="fw-bold px-4">${cliente.nome}</td>
                    <td class="px-4 text-muted">${cliente.cargo}</td>
                    <td class="px-4 text-end">
                        <button class="btn btn-light btn-acao text-primary btn-editar shadow-sm" data-id="${cliente.id}" title="Editar">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-light btn-acao text-danger btn-excluir shadow-sm ms-1" data-id="${cliente.id}" title="Excluir">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.append(linha);
        });
    }

    // NOVIDADE: Escuta a barra de pesquisa em tempo real
    $('#pesquisa-cliente').on('keyup', function() {
        const termo = $(this).val();
        carregarTabela(termo);
    });

    $('#btn-novo').on('click', function() {
        $('#modal-titulo').text('Novo Cliente');
        $('#form-cliente')[0].reset();
        $('#cliente-id').val('');
    });

    $('#form-cliente').on('submit', function(e) {
        e.preventDefault();

        const idAtual = $('#cliente-id').val();
        const nome = $('#cliente-nome').val();
        const cargo = $('#cliente-cargo').val();
        
        let clientes = getClientes();

        if (idAtual) {
            clientes = clientes.map(cliente => {
                if (cliente.id == idAtual) {
                    return { id: cliente.id, nome: nome, cargo: cargo };
                }
                return cliente;
            });
        } else {
            const novoCliente = {
                id: Date.now(),
                nome: nome,
                cargo: cargo
            };
            clientes.push(novoCliente);
        }

        setClientes(clientes);
        
        // Limpa o campo de busca ao salvar para mostrar a lista completa
        $('#pesquisa-cliente').val('');
        carregarTabela();
        
        $('#modalCliente').modal('hide'); 
    });

    $('#tabela-clientes').on('click', '.btn-excluir', function() {
        if(confirm('Tem certeza que deseja excluir este cliente permanentemente?')) {
            const idParaExcluir = $(this).data('id');
            let clientes = getClientes();
            
            clientes = clientes.filter(cliente => cliente.id != idParaExcluir);
            
            setClientes(clientes);
            carregarTabela($('#pesquisa-cliente').val()); // Mantém a busca atual
        }
    });

    $('#tabela-clientes').on('click', '.btn-editar', function() {
        const idParaEditar = $(this).data('id');
        const clientes = getClientes();
        
        const clienteSelecionado = clientes.find(cliente => cliente.id == idParaEditar);

        if(clienteSelecionado) {
            $('#cliente-id').val(clienteSelecionado.id);
            $('#cliente-nome').val(clienteSelecionado.nome);
            $('#cliente-cargo').val(clienteSelecionado.cargo);
            
            $('#modal-titulo').text('Editar Cliente');
            $('#modalCliente').modal('show');
        }
    });

});