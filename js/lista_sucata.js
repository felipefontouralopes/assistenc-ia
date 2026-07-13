let datePC = new Date().toLocaleDateString('pt-BR', {month: '2-digit', year: 'numeric'})

const [mesAtual, anoAtual] = datePC.split('/')
document.getElementById('dateMonth').value = mesAtual
document.getElementById('dateYear').value = anoAtual


document.getElementById('dateMonth').addEventListener('change', renderTable)
document.getElementById('dateYear').addEventListener('change', renderTable)

renderTable()
async function renderTable() {
        const tbody = document.querySelector('table tbody')
        tbody.innerHTML = ""

        let inputMonth = document.getElementById('dateMonth')
        let inputYear = document.getElementById('dateYear')

        let dateMonth = inputMonth ? inputMonth.value : ""
        let dateYear = inputYear ? inputYear.value : ""

        if(dateMonth && dateYear){
           datePC = `${dateMonth}/${dateYear}`
        }
            
        const listaSucatas = await getSucatas()

        if (!listaSucatas) {
            tbody.innerHTML = `<tr><td colspan="5">Servidor caiu, verificar rede!!</td></tr>`
             return
        } 
        if(listaSucatas.length === 0){
              tbody.innerHTML = `<tr><td colspan="5">Nenhuma sucata cadastrada</td></tr>`
              return
        }

        
        let indiceVisual = 1
        const sucatasAgrupadas = {}

        listaSucatas.forEach((sucata) => {

            const dateObject = new Date(sucata.data +'T00:00:00')
            const formatDateObject = dateObject.toLocaleDateString('pt-BR',{month: '2-digit', year: 'numeric'})
    
            if (formatDateObject === datePC) {
                const chaveUnica = `${sucata.codigo}_${sucata.origem}_${formatDateObject}`


                if(sucatasAgrupadas[chaveUnica]){
                    sucatasAgrupadas[chaveUnica].quantidade += Number(sucata.quantidade)
                } else {
                        sucatasAgrupadas[chaveUnica] = {
                        codigo: sucata.codigo,
                        quantidade: Number(sucata.quantidade),
                        origem: sucata.origem,
                        mesAno: formatDateObject
                    
                        }
                        }
            }
        })

        Object.values(sucatasAgrupadas).forEach((sucataFinal) => {
            const novaLinhaHTML = 
            
            `
            
                <tr>
                    <td class="nIndex">${indiceVisual}</td>
                    <td>${sucataFinal.codigo}</td>
                    <td>${sucataFinal.quantidade}</td>
                    <td>${sucataFinal.origem}</td>
                    <td>${sucataFinal.mesAno}</td>
                </tr>

            `
            tbody.insertAdjacentHTML('beforeend', novaLinhaHTML);
            indiceVisual++; 
        })

    if (tbody.innerHTML === "") {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">Nenhuma sucata cadastrada no mês de ${datePC}.</td></tr>`
    }
}

document.getElementById('btn-incluir').addEventListener('click', function(){ document.getElementById('inclusion-panel').classList.add('mostrar')
})

document.getElementById('btn-cancel').addEventListener('click', function(){ document.getElementById('inclusion-panel').classList.remove('mostrar')
})


let errorSave = 0
document.getElementById('btn-save').addEventListener('click', async function(){

    const codigo = document.getElementById('codigo').value
    const quantidade = document.getElementById('quantidade').value

    const radioCliente = document.getElementById('cliente')
    const radioDigicon = document.getElementById('digicon')

    if (codigo === "") {
        alert("Por favor, digite o código da sucata.")
        return;
    }

    if (quantidade === "" || isNaN(quantidade) || Number(quantidade) <= 0){
        alert("Por favor, insira uma quantidade válida.")
        return;
    }
    
    if (!radioDigicon.checked && !radioCliente.checked){
        alert("Por favor, selecione a origem (Digicon ou Cliente).")
        return;
    }
    const origem = radioDigicon.checked ? "Digicon" : "Cliente"

    let objSuc = {

        codigo: codigo,
        quantidade: Number (quantidade),
        origem: origem

    }

    const sucess = await newSuc(objSuc)
    // sucess = true;

    if(sucess){
        alert("Sucata salva com sucesso!")
         
        renderTable()
        errorSave = 0

         document.getElementById('codigo').value = ''
         document.getElementById('quantidade').value =''
         document.getElementById('digicon').checked = false
         document.getElementById('cliente').checked = false
    } else{ 
            if(errorSave === 0){
             alert("Erro ao salvar no servidor. Seus dados não foram perdidos, tente novamente.");
             errorSave++
             }else{
                alert(`Verificar rede ou contatar suporte! Para evitar dados duplicados, zeramos suas informações.`)
                document.getElementById('codigo').value = ''
                document.getElementById('quantidade').value = ''
                document.getElementById('digicon').checked = false
                document.getElementById('cliente').checked = false

             }

        }  
})
