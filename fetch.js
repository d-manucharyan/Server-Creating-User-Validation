fetch('http://localhost:7777/api/users', {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
        id: 21,
        name: 'david',
        age: 25,
        email: "david@gmail.com",
        password: 'dav2000'
    })
})
    .then(res => res.json())
    .then(data => console.log(data))