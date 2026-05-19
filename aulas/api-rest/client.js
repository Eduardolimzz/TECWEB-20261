const url = "http://localhost:5173/produtos";

async function criar(produto) {
  // chamada assincrona
  // await fetch(url, {
  //   method: "POST",
  //   body: JSON.stringify(produto),
  //   headers: { "content-type": "application/json" },
  // })
  //   .then((response) => {
  //     return response.json();
  //   })
  //   .then((data) => {
  //     return data;
  //   })
  //   .catch((error) => {
  //     return { msg: error.message };
  //   });

  try {
    const response = await fetch(url, {
      method: "POST",
      body: JSON.stringify(produto),
      headers: { "content-type": "application/json" },
    });
    const data = await response.json();
    return data;
  } catch (error) {
    return { msg: error.message };
  }
}

async function alterar(produto) {
  try {
    const response = await fetch(`${url}/${produto.id}`, {
      method: "PUT",
      body: JSON.stringify(produto),
      headers: { "content-type": "application/json" },
    });
    const data = await response.json();
    return data;
  } catch (error) {
    return { msg: error.message };
  }
}

async function consultar(produto) {
 try {
    const response = await fetch(`${url}/${produto.id}`, {});
    const data = await response.json();
    return data;
  } catch (error) {
    return { msg: error.message };
  }  
}

async function listar() {
 try {
    const response = await fetch(url, {});
    const data = await response.json();
    return data;
  } catch (error) {
    return { msg: error.message };
  }  
}

async function excluir(produto) {
 try {
    const response = await fetch(`${url}/${produto.id}`, {
      method: 'DELETE'
    });
    const data = await response.json();
    return data;
  } catch (error) {
    return { msg: error.message };
  }    
}

export { criar, listar, consultar, alterar, excluir };
