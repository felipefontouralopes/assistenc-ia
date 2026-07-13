 async function getSucatas() {
    try {
        const resposta = await fetch('http://localhost:3000/api/sucatas');
        return await resposta.json();
    } catch (error) {
        console.error("Erro na API:", error);
        return null;
    }
}
 
 async function newSuc(dados) {
    try{
        const sendSuc = await fetch ('http://localhost:3000/api/sucatas', {
            method: 'POST',
            headers:{
                'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        if(sendSuc.ok){
            const sucataSalva = await sendSuc.json();
            return true;
            }else{
                console.error("Erro no servidor", sendSuc.status);
                return false;
        }
        
    }catch (error) {
        console.error("Erro na requisição:", error);
        return false;
        }
}
