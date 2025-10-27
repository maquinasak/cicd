function getGreeting() {
    const name = document.getElementById('nameInput').value;
    fetch(`/greet?name=${name}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById('greeting').innerText = data.greeting;
        })
        .catch(error => {
            console.error('Error fetching greeting:', error);
        });
}

document.getElementById('greetForm').addEventListener('submit', function(event) {
    event.preventDefault();
    getGreeting();
});