const loadBtn = document.getElementById('loadBtn');
const displayArea = document.getElementById('displayArea');
const loading = document.getElementById('loading');

loadBtn.addEventListener('click', () => {
    displayArea.innerHTML = '';
    loading.classList.remove('hidden');

    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch');
            return response.json();
        })
        .then(data => {
            loading.classList.add('hidden'); 
            
            data.forEach(user => {
                const userDiv = document.createElement('div');
                userDiv.className = 'user-item';
                
                userDiv.innerHTML = 
                    `<strong>Name:</strong> ${user.name}<br>
                    <strong>Email:</strong> ${user.email}`
                ;
                
                displayArea.appendChild(userDiv);
            });
        })
        .catch(error => {
            loading.classList.add('hidden');
            displayArea.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
        });
});