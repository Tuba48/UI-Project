document.querySelectorAll('.read-more-btn').forEach(button => {
    button.addEventListener('click', function() {
        const metaDiv = this.previousElementSibling;
        
        metaDiv.classList.toggle('d-none');
        
        if (metaDiv.classList.contains('d-none')) {
            this.textContent = 'Click for more information';
        } else {
            this.textContent = 'see less';
        }
    });
});