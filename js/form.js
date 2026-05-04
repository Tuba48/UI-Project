document.getElementById('myForm').addEventListener('submit', function(event) {
    event.preventDefault();

    this.style.display = 'none';

    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'block';
    
    console.log("The form has been sent successfully!");
});