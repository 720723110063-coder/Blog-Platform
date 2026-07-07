function addPost() {

    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;

    if (title === "" || content === "") {
        alert("Please enter both title and content.");
        return;
    }

    let posts = document.getElementById("posts");

    posts.innerHTML += `
        <div class="post">
            <h2>${title}</h2>
            <p>${content}</p>

            <input type="text" placeholder="Write a comment..." class="commentInput">
            <button onclick="addComment(this)">Add Comment</button>

            <ul class="comments"></ul>
        </div>
    `;

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

function addComment(button) {

    let post = button.parentElement;
    let input = post.querySelector(".commentInput");
    let comments = post.querySelector(".comments");

    if (input.value.trim() !== "") {
        comments.innerHTML += `<li>${input.value}</li>`;
        input.value = "";
    }
}