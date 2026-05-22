const miniTwitter = {

  usuarios: [
    {
      username: 'alana',
    }
  ],

  posts: [
    {
      id: 1,
      owner: 'alana',
      content: 'Meu primeiro post'
    }
  ],
};

// CREATE
function createPost(dados){

  miniTwitter.posts.push({
    id: miniTwitter.posts.length + 1,
    owner: dados.owner,
    content: dados.content
  });

  renderPosts();
}

// READ
function listPosts(){
  return miniTwitter.posts;
}

// UPDATE
function updatePost(id, novoConteudo){

  const postToUpdate = listPosts().find((post)=>{
    return post.id === id;
  });

  postToUpdate.content = novoConteudo;

  renderPosts();
}

// DELETE
function deletePost(id){

  const updatedList = listPosts().filter((postAtual)=>{
    return postAtual.id !== id;
  });

  miniTwitter.posts = updatedList;

  renderPosts();
}

// ADICIONAR POST PELO HTML
function addPost(){

  const username = document.getElementById('username').value;

  const content = document.getElementById('content').value;

  createPost({
    owner: username,
    content: content
  });

  document.getElementById('content').value = '';
}

// MOSTRAR POSTS NA TELA
function renderPosts(){

  const postsContainer = document.getElementById('posts');

  postsContainer.innerHTML = '';

  miniTwitter.posts.forEach((post)=>{

    postsContainer.innerHTML += `
      <div class="post">

        <h3>@${post.owner}</h3>

        <p>${post.content}</p>

        <button onclick="editPost(${post.id})">
          Editar
        </button>

        <button onclick="deletePost(${post.id})">
          Excluir
        </button>

      </div>
    `;
  });
}

// EDITAR POST
function editPost(id){

  const novoConteudo = prompt('Digite o novo conteúdo');

  if(novoConteudo){
    updatePost(id, novoConteudo);
  }
}

renderPosts();