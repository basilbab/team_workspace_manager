async function signup() {

            const username = document.getElementById('username').value
            const password = document.getElementById('password').value
            
            let userData = {
                username: username,
                password: password,               
            };
            await fetch("http://localhost:3000/user/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            })
                .then(response => {
                    return response.json();
                })
                .then(data => {
                   
                    
                    if (data.success === true) {
                        alert(data.data);
                        window.location.href = "http://localhost:3000/signin";
                        return;
                    }
                    else
                    {
                        alert(data.data);
                    }
                   

                    
                })
                .catch(error => {
                    
                    alert(error);
                });

        }