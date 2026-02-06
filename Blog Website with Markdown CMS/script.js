let posts = JSON.parse(localStorage.getItem("posts")) || [];

const markdownInput = document.getElementById("markdownInput");
const preview = document.getElementById("preview");
const postList = document.getElementById("postList");
const categoryFilter = document.getElementById("categoryFilter");

// Live Markdown Preview
markdownInput.addEventListener("input", () => {
  preview.innerHTML = marked.parse(markdownInput.value);
});

// Save Post
function savePost() {

  const title = document.getElementById("titleInput").value;
  const category = document.getElementById("categoryInput").value;
  const content = markdownInput.value;

  if (!title || !category || !content) return alert("Fill all fields");

  posts.push({
    title,
    category,
    content,
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem("posts", JSON.stringify(posts));

  document.getElementById("titleInput").value = "";
  document.getElementById("categoryInput").value = "";
  markdownInput.value = "";
  preview.innerHTML = "";

  renderPosts();
}

// Render Posts
function renderPosts(filter = "") {

  postList.innerHTML = "";

  posts
    .filter(post => post.category.toLowerCase().includes(filter.toLowerCase()))
    .forEach(post => {

      const div = document.createElement("div");
      div.className = "post-card";

      div.innerHTML = `
        <h3>${post.title}</h3>
        <small class="text-muted">${post.category} | ${post.date}</small>
        <hr/>
        <div>${marked.parse(post.content)}</div>
      `;

      postList.appendChild(div);
    });
}

// Category Filter
categoryFilter.addEventListener("input", (e) => {
  renderPosts(e.target.value);
});

// Initial Load
renderPosts();
