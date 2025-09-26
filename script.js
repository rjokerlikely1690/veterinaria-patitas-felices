// Funcionalidad para mostrar mensaje de confirmación al agendar cita
document.addEventListener('DOMContentLoaded', function() {
    const appointmentForm = document.querySelector('#citas form');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener los valores del formulario
            const ownerName = this.querySelector('input[placeholder="Nombre del dueño"]').value;
            const petName = this.querySelector('input[placeholder="Nombre de la mascota"]').value;
            const service = this.querySelector('select').value;
            const date = this.querySelector('input[type="date"]').value;
            const time = this.querySelector('input[type="time"]').value;
            
            // Validar que todos los campos estén llenos
            if (!ownerName || !petName || !service || !date || !time) {
                alert('Por favor, completa todos los campos requeridos.');
                return;
            }
            
            // Crear mensaje de confirmación simple
            const confirmationMessage = document.createElement('div');
            confirmationMessage.className = 'simple-message';
            confirmationMessage.innerHTML = `
                Cita agendada para ${ownerName} y su mascota ${petName}. Te contactaremos pronto.
            `;
            
            // Insertar el mensaje después del formulario
            appointmentForm.parentNode.insertBefore(confirmationMessage, appointmentForm.nextSibling);
            
            // Limpiar el formulario
            this.reset();
            
            // Scroll hacia el mensaje
            confirmationMessage.scrollIntoView({ behavior: 'smooth' });
            
            // Remover el mensaje después de 5 segundos
            setTimeout(() => {
                if (confirmationMessage.parentNode) {
                    confirmationMessage.remove();
                }
            }, 5000);
        });
    }
});
