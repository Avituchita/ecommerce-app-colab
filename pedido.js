// pedido.js - Lógica básica para la gestión de pedidos
class Pedido {
    constructor(id, idUsuario, listaProductos, total) {
        this.id = id;
        this.idUsuario = idUsuario;
        this.listaProductos = listaProductos;
        this.total = total;
        this.estado = 'Pendiente';
        this.fechaCreacion = new Date();
    }

    // Función para actualizar estado (preparando para la pasarela)
    confirmarPago() {
        if (this.total > 0) {
            this.estado = 'Pagado';
            console.log(`El pedido ${this.id} ha sido pagado exitosamente.`);
            return true;
        }
        return false;
    }
}

module.exports = Pedido;