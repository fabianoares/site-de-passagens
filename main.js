const tickets = [
    {
        id: 1,
        origem: "São Paulo",
        destino: "Rio de Janeiro",
        data: "2025-09-15",
        preco: 1199.90
    },
    {
        id: 2,
        origem: "Maranhão",
        destino: "São luiz",
        data: "2025-12-20",
        preco: 199.90
    },
    {
        id: 3,
        origem: "Curitiba",
        destino: "Florianópolis",
        data: "2025-09-25",
        preco: 1149.90
    }
];

function renderTickets() {
    const list = document.getElementById('ticket-list');
    list.innerHTML = '';
    tickets.forEach(ticket => {
        const div = document.createElement('div');
        div.className = 'ticket';
        div.innerHTML = `
            <div class="ticket-info">
                <strong>${ticket.origem} → ${ticket.destino}</strong><br>
                Data: ${ticket.data}<br>
                Preço: R$ ${ticket.preco.toFixed(2)}
            </div>
            <button onclick="buyTicket(${ticket.id})">Comprar</button>
        `;
        list.appendChild(div);
    });
}

function buyTicket(id) {
    const ticket = tickets.find(t => t.id === id);
    document.getElementById('ticket-list').classList.add('hidden');
    document.getElementById('confirmation').classList.remove('hidden');
    document.getElementById('ticket-info').innerText = 
        `Origem: ${ticket.origem}\nDestino: ${ticket.destino}\nData: ${ticket.data}\nPreço: R$ ${ticket.preco.toFixed(2)}`;
}

window.onload = renderTickets;