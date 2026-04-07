function like(postId) {
  const likeCount = document.getElementById(`likes-count-${postId}`);
  const likeButton = document.getElementById(`like-button-${postId}`);

  fetch(`/like-post/${postId}`, { method: "POST" })
    .then((res) => res.json())
    .then((data) => {
      likeCount.innerHTML = data["likes"];

      if (data["liked"] === true) {
        likeButton.classList.remove("fa-regular", "heart-unliked");
        likeButton.classList.add("fa-solid", "heart-liked");
      } else {
        likeButton.classList.remove("fa-solid", "heart-liked");
        likeButton.classList.add("fa-regular", "heart-unliked");
      }
    })
    .catch((e) => alert("Could not like post."));
}